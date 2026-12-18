import type { Role } from "../../generated/prisma/enums.js";
import type { Session } from "../../auth/session.js";
import { hasRole } from "../../auth/session.js";
import { db } from "../../db.js";
import { z } from "zod/v4";
import { ApiError } from "../../http.js";
import { randomUUID } from "node:crypto";
import { ACADEMY_BUCKET, getStorage, isStorageConfigured } from "../../storage.js";

const canManageAcademy = (role: Role) =>
  role === "OWNER" || role === "ADMIN";

export type CourseSummary = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  passScore: number;
  lessonCount: number;
  questionCount: number;
  enrolled: number;
  completed: number;
  myProgress: number;
  createdAt: Date;
  updatedAt: Date;
};

export type CourseDetail = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  passScore: number;
  lessons: {
    id: string;
    title: string;
    content: string;
    durationMinutes: number;
    order: number;
    materials: {
      id: string;
      type: "VIDEO" | "DOCUMENT";
      title: string;
      // secureUrl: string;
      originalFilename: string | null;
      mimeType: string | null;
      durationSeconds: number | null;
    }[];
  }[];
  quiz: {
    id: string;
    question: string;
    options: string[];
  }[];
  materials: {
    id: string;
    type: "VIDEO" | "DOCUMENT";
    title: string;
    // secureUrl: string;
    originalFilename: string | null;
    mimeType: string | null;
    durationSeconds: number | null;
  }[];
  myProgress: number;
  completedLessonIds: string[];
  enrollmentStatus: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
  myScore: number | null;
};

export async function listCourses(
  session: Session,
): Promise<CourseSummary[]> {
  const canManage = canManageAcademy(session.role);

  const courses = await db.course.findMany({
    where: {
      companyId: session.companyId,
      ...(canManage ? {} : { status: "PUBLISHED" }),
    },
    include: {
      _count: {
        select: {
          lessons: true,
          questions: true,
          userEnrollments: true,
        },
      },
      userEnrollments: {
        where: {
          companyId: session.companyId,
          userId: session.userId,
        },
        select: {
          progress: true,
        },
        take: 1,
      },
    },
    orderBy: { createdAt: "desc" },
  });

  if (courses.length === 0) return [];

  const completedCounts = await db.courseEnrollment.groupBy({
    by: ["courseId"],
    where: {
      companyId: session.companyId,
      courseId: { in: courses.map((course) => course.id) },
      status: "COMPLETED",
    },
    _count: { _all: true },
  });

  const completedByCourse = new Map(
    completedCounts.map((item) => [item.courseId, item._count._all]),
  );

  return courses.map((course) => ({
    id: course.id,
    title: course.title,
    description: course.description ?? "",
    category: course.category ?? "General",
    status: course.status,
    passScore: course.passScore,
    lessonCount: course._count.lessons,
    questionCount: course._count.questions,
    enrolled: course._count.userEnrollments,
    completed: completedByCourse.get(course.id) ?? 0,
    myProgress: course.userEnrollments[0]?.progress ?? 0,
    createdAt: course.createdAt,
    updatedAt: course.updatedAt,
  }));
}

export async function getCourse(
  session: Session,
  courseId: string,
): Promise<CourseDetail | null> {
  const canManage = hasRole(session, "ADMIN");

  const course = await db.course.findFirst({
    where: {
      id: courseId,
      companyId: session.companyId,
      ...(canManage ? {} : { status: "PUBLISHED" }),
    },
    include: {
      lessons: {
        orderBy: { order: "asc" },
        include: {
          materials: {
            where: { companyId: session.companyId },
            orderBy: { createdAt: "asc" },
            select: {
              id: true,
              type: true,
              title: true,

              originalFilename: true,
              mimeType: true,
              durationSeconds: true,
            },
          },
        },
      },
      questions: {
        select: {
          id: true,
          question: true,
          options: true,
        },
      },
      materials: {
        where: { companyId: session.companyId, lessonId: null },
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          type: true,
          title: true,

          originalFilename: true,
          mimeType: true,
          durationSeconds: true,
        },
      },
      userEnrollments: {
        where: {
          companyId: session.companyId,
          userId: session.userId,
        },
        select: {
          progress: true,
          completedLessonIds: true,
          status: true,
          score: true,
        },
        take: 1,
      },
    },
  });

  if (!course) return null;

  const enrollment = course.userEnrollments[0];

  return {
    id: course.id,
    title: course.title,
    description: course.description ?? "",
    category: course.category ?? "General",
    status: course.status,
    passScore: course.passScore,
    lessons: course.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      content: lesson.content,
      durationMinutes: lesson.durationMinutes,
      order: lesson.order,
      materials: lesson.materials,
    })),
    // Never expose correctIndex to the browser.
    quiz: course.questions.map((question) => ({
      id: question.id,
      question: question.question,
      options: question.options,
    })),
    materials: course.materials,
    myProgress: enrollment?.progress ?? 0,
    completedLessonIds: enrollment?.completedLessonIds ?? [],
    enrollmentStatus: enrollment?.status ?? "NOT_STARTED",
    myScore: enrollment?.score ?? null,
  };
}
// -----------------------------------------------------------------------------
// Learner progress and server-side quiz grading
// -----------------------------------------------------------------------------


export const completeLessonInput = z.object({
  lessonId: z.string().min(1),
});

export const submitQuizInput = z.object({
  answers: z.array(
    z.object({
      questionId: z.string().min(1),
      selectedIndex: z.number().int().nonnegative(),
    }),
  ).min(1),
});

export async function completeCourseLesson(
  session: Session,
  courseId: string,
  input: z.infer<typeof completeLessonInput>,
) {
  return db.$transaction(async (tx) => {
    const course = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
        ...(canManageAcademy(session.role)
          ? {}
          : { status: "PUBLISHED" }),
      },
      select: {
        id: true,
        lessons: {
          select: { id: true },
        },
      },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    const lessonExists = course.lessons.some(
      (lesson) => lesson.id === input.lessonId,
    );

    if (!lessonExists) {
      throw new ApiError(404, "Lesson not found");
    }

    const existing = await tx.courseEnrollment.findUnique({
      where: {
        courseId_userId: {
          courseId,
          userId: session.userId,
        },
      },
    });

    if (existing && existing.companyId !== session.companyId) {
      throw new ApiError(409, "Enrollment company mismatch");
    }

    const completedIds = new Set(
      existing?.completedLessonIds ?? [],
    );

    completedIds.add(input.lessonId);

    const completedLessonIds = [...completedIds];
    const lessonCount = course.lessons.length;

    const progress = lessonCount > 0
      ? Math.round((completedLessonIds.length / lessonCount) * 100)
      : 0;

    const now = new Date();

    const enrollment = existing
      ? await tx.courseEnrollment.update({
        where: { id: existing.id },
        data: {
          completedLessonIds,
          progress,
          status:
            existing.status === "COMPLETED"
              ? "COMPLETED"
              : "IN_PROGRESS",
          lastAccessedAt: now,
        },
      })
      : await tx.courseEnrollment.create({
        data: {
          companyId: session.companyId,
          courseId,
          userId: session.userId,
          completedLessonIds,
          progress,
          status: "IN_PROGRESS",
          lastAccessedAt: now,
        },
      });

    return {
      progress: enrollment.progress,
      completedLessonIds: enrollment.completedLessonIds,
      status: enrollment.status,
    };
  });
}

export async function submitCourseQuiz(
  session: Session,
  courseId: string,
  input: z.infer<typeof submitQuizInput>,
) {
  return db.$transaction(async (tx) => {
    const course = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
        ...(canManageAcademy(session.role)
          ? {}
          : { status: "PUBLISHED" }),
      },
      select: {
        id: true,
        passScore: true,
        lessons: {
          select: { id: true },
        },
        questions: {
          select: {
            id: true,
            options: true,
            correctIndex: true,
          },
        },
      },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (course.questions.length === 0) {
      throw new ApiError(400, "This course has no quiz questions");
    }

    if (input.answers.length !== course.questions.length) {
      throw new ApiError(400, "Please answer every quiz question");
    }

    const answerMap = new Map(
      input.answers.map((answer) => [
        answer.questionId,
        answer.selectedIndex,
      ]),
    );

    if (answerMap.size !== input.answers.length) {
      throw new ApiError(400, "Duplicate quiz answers are not allowed");
    }

    for (const question of course.questions) {
      const selectedIndex = answerMap.get(question.id);

      if (
        selectedIndex === undefined ||
        selectedIndex >= question.options.length
      ) {
        throw new ApiError(400, "Invalid quiz answer");
      }
    }

    const existing = await tx.courseEnrollment.findUnique({
      where: {
        courseId_userId: {
          courseId,
          userId: session.userId,
        },
      },
    });

    if (existing && existing.companyId !== session.companyId) {
      throw new ApiError(409, "Enrollment company mismatch");
    }

    if (existing?.status === "COMPLETED" && existing.score !== null) {
      return {
        score: existing.score,
        passed: true,
        passScore: course.passScore,
        status: existing.status,
        progress: existing.progress,
        completedAt: existing.completedAt,
      };
    }

    const completedIds = new Set(
      existing?.completedLessonIds ?? [],
    );

    const allLessonsCompleted = course.lessons.every(
      (lesson) => completedIds.has(lesson.id),
    );

    if (!allLessonsCompleted) {
      throw new ApiError(
        400,
        "Complete all course lessons before submitting the quiz",
      );
    }

    const correctAnswers = course.questions.reduce(
      (total, question) =>
        total +
        (answerMap.get(question.id) === question.correctIndex ? 1 : 0),
      0,
    );

    const score = Math.round(
      (correctAnswers / course.questions.length) * 100,
    );

    const passed = score >= course.passScore;
    const now = new Date();

    const enrollment = existing
      ? await tx.courseEnrollment.update({
        where: { id: existing.id },
        data: {
          score,
          status: passed ? "COMPLETED" : "IN_PROGRESS",
          progress: passed ? 100 : existing.progress,
          completedAt: passed ? now : null,
          lastAccessedAt: now,
        },
      })
      : await tx.courseEnrollment.create({
        data: {
          companyId: session.companyId,
          courseId,
          userId: session.userId,
          score,
          status: passed ? "COMPLETED" : "IN_PROGRESS",
          progress: passed ? 100 : 0,
          completedAt: passed ? now : null,
          lastAccessedAt: now,
        },
      });

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.quiz.submit",
        entity: "CourseEnrollment",
        entityId: enrollment.id,
        ...(existing
          ? {
            before: {
              score: existing.score,
              status: existing.status,
            },
          }
          : {}),
        after: {
          score,
          passed,
          status: enrollment.status,
        },
      },
    });

    return {
      score,
      passed,
      passScore: course.passScore,
      status: enrollment.status,
      progress: enrollment.progress,
      completedAt: enrollment.completedAt,
    };
  });
}



export const createCourseInput = z.object({
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().max(5000).optional(),
  category: z.string().trim().max(80).optional(),
  passScore: z.number().int().min(1).max(100).optional(),
});

export async function createCourse(
  session: Session,
  input: z.infer<typeof createCourseInput>,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  return db.$transaction(async (tx) => {
    const course = await tx.course.create({
      data: {
        companyId: session.companyId,
        title: input.title,
        description: input.description || null,
        category: input.category || null,
        passScore: input.passScore ?? 70,
        status: "DRAFT",
        createdByUserId: session.userId,
      },
      select: {
        id: true,
        companyId: true,
        title: true,
        description: true,
        category: true,
        passScore: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.course.create",
        entity: "Course",
        entityId: course.id,
        after: {
          title: course.title,
          category: course.category,
          status: course.status,
          passScore: course.passScore,
        },
      },
    });

    return course;
  });
}

export const updateCourseInput = z
  .object({
    title: z.string().trim().min(2).max(160).optional(),
    description: z.string().trim().max(5000).nullable().optional(),
    category: z.string().trim().max(80).nullable().optional(),
    passScore: z.number().int().min(1).max(100).optional(),
    status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

export async function updateCourse(
  session: Session,
  courseId: string,
  input: z.infer<typeof updateCourseInput>,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  return db.$transaction(async (tx) => {
    const lockedCourses = await tx.$queryRaw<
      Array<{ id: string; status: string }>
    >`
      SELECT "id", "status"
      FROM "Course"
      WHERE "id" = ${courseId}
        AND "companyId" = ${session.companyId}
      FOR UPDATE
    `;

    if (lockedCourses.length === 0) {
      throw new ApiError(404, "Course not found");
    }

    const existing = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
      },
      select: {
        id: true,
        title: true,
        description: true,
        category: true,
        passScore: true,
        status: true,
        _count: {
          select: {
            lessons: true,
            questions: true,
          },
        },
      },
    });

    if (!existing) {
      throw new ApiError(404, "Course not found");
    }

    const hasMetadataChanges =
      input.title !== undefined ||
      input.description !== undefined ||
      input.category !== undefined ||
      input.passScore !== undefined;

    if (existing.status !== "DRAFT" && hasMetadataChanges) {
      throw new ApiError(
        400,
        "Only draft courses can have their details edited. Unpublish the course first.",
      );
    }

    if (
      input.status === "PUBLISHED" &&
      (existing._count.lessons === 0 || existing._count.questions === 0)
    ) {
      throw new ApiError(
        400,
        "Add at least one lesson and one quiz question before publishing",
      );
    }

    const course = await tx.course.update({
      where: { id: existing.id },
      data: {
        ...(input.title !== undefined ? { title: input.title } : {}),
        ...(input.description !== undefined
          ? { description: input.description }
          : {}),
        ...(input.category !== undefined
          ? { category: input.category }
          : {}),
        ...(input.passScore !== undefined
          ? { passScore: input.passScore }
          : {}),
        ...(input.status !== undefined ? { status: input.status } : {}),
      },
      select: {
        id: true,
        companyId: true,
        title: true,
        description: true,
        category: true,
        passScore: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.course.update",
        entity: "Course",
        entityId: course.id,
        before: {
          title: existing.title,
          description: existing.description,
          category: existing.category,
          passScore: existing.passScore,
          status: existing.status,
        },
        after: {
          title: course.title,
          description: course.description,
          category: course.category,
          passScore: course.passScore,
          status: course.status,
        },
      },
    });

    return course;
  });
}


export const createLessonInput = z.object({
  title: z.string().trim().min(2).max(160),
  content: z.string().trim().min(1).max(50000),
  durationMinutes: z.number().int().min(0).max(10000).optional(),
  order: z.number().int().min(1).optional(),
});

export async function createCourseLesson(
  session: Session,
  courseId: string,
  input: z.infer<typeof createLessonInput>,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  return db.$transaction(async (tx) => {
    const lockedCourses = await tx.$queryRaw<
      Array<{ id: string; status: string }>
    >`
      SELECT "id", "status"
      FROM "Course"
      WHERE "id" = ${courseId}
        AND "companyId" = ${session.companyId}
      FOR UPDATE
    `;

    if (lockedCourses.length === 0) {
      throw new ApiError(404, "Course not found");
    }

    const course = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
      },
      select: {
        id: true,
        status: true,
      },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (course.status !== "DRAFT") {
      throw new ApiError(400, "Only draft courses can be modified");
    }

    const lastLesson = await tx.lesson.aggregate({
      where: { courseId: course.id },
      _max: { order: true },
    });

    const lesson = await tx.lesson.create({
      data: {
        courseId: course.id,
        title: input.title,
        content: input.content,
        durationMinutes: input.durationMinutes ?? 0,
        order: input.order ?? (lastLesson._max.order ?? 0) + 1,
      },
    });

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.lesson.create",
        entity: "Lesson",
        entityId: lesson.id,
        after: {
          courseId: course.id,
          title: lesson.title,
          order: lesson.order,
          durationMinutes: lesson.durationMinutes,
        },
      },
    });

    return lesson;
  });
}

export const updateLessonInput = z
  .object({
    title: z.string().trim().min(2).max(160).optional(),
    content: z.string().trim().min(1).max(50000).optional(),
    durationMinutes: z.number().int().min(0).max(10000).optional(),
    order: z.number().int().min(1).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

export async function updateCourseLesson(
  session: Session,
  courseId: string,
  lessonId: string,
  input: z.infer<typeof updateLessonInput>,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  return db.$transaction(async (tx) => {
    const lockedCourses = await tx.$queryRaw<
      Array<{ id: string; status: string }>
    >`
      SELECT "id", "status"
      FROM "Course"
      WHERE "id" = ${courseId}
        AND "companyId" = ${session.companyId}
      FOR UPDATE
    `;

    if (lockedCourses.length === 0) {
      throw new ApiError(404, "Course not found");
    }

    const course = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
      },
      select: { id: true, status: true },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (course.status !== "DRAFT") {
      throw new ApiError(400, "Only draft courses can be modified");
    }

    const existing = await tx.lesson.findFirst({
      where: {
        id: lessonId,
        courseId: course.id,
      },
    });

    if (!existing) {
      throw new ApiError(404, "Lesson not found");
    }

    const lesson = await tx.lesson.update({
      where: { id: existing.id },
      data: input,
    });

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.lesson.update",
        entity: "Lesson",
        entityId: lesson.id,
        before: {
          title: existing.title,
          content: existing.content,
          durationMinutes: existing.durationMinutes,
          order: existing.order,
        },
        after: {
          title: lesson.title,
          content: lesson.content,
          durationMinutes: lesson.durationMinutes,
          order: lesson.order,
        },
      },
    });

    return lesson;
  });
}


export const createQuizQuestionInput = z.object({
  question: z.string().trim().min(5).max(2000),
  options: z.array(z.string().trim().min(1).max(500)).min(2).max(6),
  correctIndex: z.number().int().nonnegative(),
}).refine(
  (data) => data.correctIndex < data.options.length,
  { message: "Correct answer index is outside the options range" },
);

export async function createCourseQuizQuestion(
  session: Session,
  courseId: string,
  input: z.infer<typeof createQuizQuestionInput>,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  return db.$transaction(async (tx) => {
    const lockedCourses = await tx.$queryRaw<
      Array<{ id: string; status: string }>
    >`
      SELECT "id", "status"
      FROM "Course"
      WHERE "id" = ${courseId}
        AND "companyId" = ${session.companyId}
      FOR UPDATE
    `;

    if (lockedCourses.length === 0) {
      throw new ApiError(404, "Course not found");
    }

    const course = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
      },
      select: { id: true, status: true },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (course.status !== "DRAFT") {
      throw new ApiError(400, "Only draft courses can be modified");
    }

    const question = await tx.quizQuestion.create({
      data: {
        courseId: course.id,
        question: input.question,
        options: input.options,
        correctIndex: input.correctIndex,
      },
      select: {
        id: true,
        courseId: true,
        question: true,
        options: true,
        correctIndex: true,
      },
    });

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.quiz_question.create",
        entity: "QuizQuestion",
        entityId: question.id,
        after: {
          courseId: course.id,
          question: question.question,
          options: question.options,
          correctIndex: question.correctIndex,
        },
      },
    });

    return question;
  });
}


export const updateQuizQuestionInput = z
  .object({
    question: z.string().trim().min(5).max(2000).optional(),
    options: z.array(z.string().trim().min(1).max(500)).min(2).max(6).optional(),
    correctIndex: z.number().int().nonnegative().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

export async function updateCourseQuizQuestion(
  session: Session,
  courseId: string,
  questionId: string,
  input: z.infer<typeof updateQuizQuestionInput>,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  return db.$transaction(async (tx) => {
    const lockedCourses = await tx.$queryRaw<
      Array<{ id: string; status: string }>
    >`
      SELECT "id", "status"
      FROM "Course"
      WHERE "id" = ${courseId}
        AND "companyId" = ${session.companyId}
      FOR UPDATE
    `;

    if (lockedCourses.length === 0) {
      throw new ApiError(404, "Course not found");
    }

    const course = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
      },
      select: { id: true, status: true },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (course.status !== "DRAFT") {
      throw new ApiError(400, "Only draft courses can be modified");
    }

    const existing = await tx.quizQuestion.findFirst({
      where: {
        id: questionId,
        courseId: course.id,
      },
    });

    if (!existing) {
      throw new ApiError(404, "Quiz question not found");
    }

    const nextOptions = input.options ?? existing.options;
    const nextCorrectIndex = input.correctIndex ?? existing.correctIndex;

    if (nextCorrectIndex >= nextOptions.length) {
      throw new ApiError(
        400,
        "Correct answer index is outside the options range",
      );
    }

    const question = await tx.quizQuestion.update({
      where: { id: existing.id },
      data: input,
      select: {
        id: true,
        courseId: true,
        question: true,
        options: true,
        correctIndex: true,
      },
    });

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.quiz_question.update",
        entity: "QuizQuestion",
        entityId: question.id,
        before: {
          question: existing.question,
          options: existing.options,
          correctIndex: existing.correctIndex,
        },
        after: {
          question: question.question,
          options: question.options,
          correctIndex: question.correctIndex,
        },
      },
    });

    return question;
  });
}


export async function deleteCourseQuizQuestion(
  session: Session,
  courseId: string,
  questionId: string,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  return db.$transaction(async (tx) => {
    const lockedCourses = await tx.$queryRaw<
      Array<{ id: string; status: string }>
    >`
      SELECT "id", "status"
      FROM "Course"
      WHERE "id" = ${courseId}
        AND "companyId" = ${session.companyId}
      FOR UPDATE
    `;

    if (lockedCourses.length === 0) {
      throw new ApiError(404, "Course not found");
    }

    const course = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
      },
      select: { id: true, status: true },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (course.status !== "DRAFT") {
      throw new ApiError(400, "Only draft courses can be modified");
    }

    const question = await tx.quizQuestion.findFirst({
      where: {
        id: questionId,
        courseId: course.id,
      },
    });

    if (!question) {
      throw new ApiError(404, "Quiz question not found");
    }

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.quiz_question.delete",
        entity: "QuizQuestion",
        entityId: question.id,
        before: {
          courseId: course.id,
          question: question.question,
          options: question.options,
          correctIndex: question.correctIndex,
        },
      },
    });

    await tx.quizQuestion.delete({
      where: { id: question.id },
    });

    return { success: true };
  });
}


/**
 * Admin-only course detail for the Academy management interface.
 * Includes quiz answer keys, which must never be returned by learner APIs.
 */
export async function getManageCourse(
  session: Session,
  courseId: string,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  const course = await db.course.findFirst({
    where: {
      id: courseId,
      companyId: session.companyId,
    },
    include: {
      lessons: {
        orderBy: { order: "asc" },
        include: {
          materials: {
            where: { companyId: session.companyId },
            orderBy: { createdAt: "asc" },
          },
        },
      },
      questions: {
        orderBy: { id: "asc" },
      },
      materials: {
        where: { companyId: session.companyId },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  return course;
}


const VIDEO_FORMATS = ["mp4", "mov", "webm", "m4v"];
const DOCUMENT_FORMATS = ["pdf", "doc", "docx", "ppt", "pptx", "xls", "xlsx", "txt"];

const academyFolder = (companyId: string, courseId: string) => `${companyId}/${courseId}/`;

export const createAcademyUploadSignatureInput = z.object({
  type: z.enum(["VIDEO", "DOCUMENT"]),
  filename: z.string().trim().min(1).max(255),
});

/**
 * Step 1 of a material upload: a one-time Supabase Storage upload URL for a
 * fresh path inside this course's folder. The browser PUTs the file there.
 */
export async function createAcademyUploadSignature(
  session: Session,
  courseId: string,
  input: z.infer<typeof createAcademyUploadSignatureInput>,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  const course = await db.course.findFirst({
    where: {
      id: courseId,
      companyId: session.companyId,
    },
    select: {
      id: true,
      status: true,
    },
  });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  if (course.status !== "DRAFT") {
    throw new ApiError(400, "Only draft courses can be modified");
  }

  if (!isStorageConfigured()) {
    throw new ApiError(500, "File storage is not configured");
  }

  const resourceType = input.type === "VIDEO" ? "video" : "raw";
  const allowedFormats = input.type === "VIDEO" ? VIDEO_FORMATS : DOCUMENT_FORMATS;

  const extension = input.filename.includes(".") ? input.filename.split(".").pop()!.toLowerCase() : "";
  if (!allowedFormats.includes(extension)) {
    throw new ApiError(400, `Allowed file types: ${allowedFormats.join(", ")}`);
  }

  const path = `${academyFolder(session.companyId, course.id)}${randomUUID()}.${extension}`;
  const { data, error } = await getStorage().from(ACADEMY_BUCKET).createSignedUploadUrl(path);

  if (error || !data) {
    throw new ApiError(502, "Could not prepare the upload. Please try again.");
  }

  return {
    uploadUrl: data.signedUrl,
    path: data.path,
    resourceType,
    allowedFormats,
  };
}

export const createCourseMaterialInput = z.object({
  type: z.enum(["VIDEO", "DOCUMENT"]),
  title: z.string().trim().min(2).max(160),
  path: z.string().trim().min(1).max(500),
  lessonId: z.string().trim().min(1).optional(),
  originalFilename: z.string().trim().min(1).max(255).optional(),
  durationSeconds: z.number().int().min(0).max(24 * 60 * 60).optional(),
});

/** Step 2: verify the uploaded object in Storage, then record it. */
export async function createCourseMaterial(
  session: Session,
  courseId: string,
  input: z.infer<typeof createCourseMaterialInput>,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }
  const authorizedCourse = await db.course.findFirst({
    where: {
      id: courseId,
      companyId: session.companyId,
    },
    select: {
      id: true,
      status: true,
    },
  });

  if (!authorizedCourse) {
    throw new ApiError(404, "Course not found");
  }

  if (authorizedCourse.status !== "DRAFT") {
    throw new ApiError(400, "Only draft courses can be modified");
  }

  const resourceType = input.type === "VIDEO" ? "video" : "raw";
  const allowedFormats = input.type === "VIDEO" ? VIDEO_FORMATS : DOCUMENT_FORMATS;

  if (!input.path.startsWith(academyFolder(session.companyId, courseId)) || input.path.includes("..")) {
    throw new ApiError(400, "Invalid Academy upload reference");
  }

  const verifiedFormat = input.path.split(".").pop()?.toLowerCase();
  if (!verifiedFormat || !allowedFormats.includes(verifiedFormat)) {
    throw new ApiError(400, "Uploaded asset verification failed: unsupported_or_missing_format");
  }

  // Verify the uploaded object directly with Storage.
  const { data: info, error: infoError } = await getStorage().from(ACADEMY_BUCKET).info(input.path);
  if (infoError || !info) {
    throw new ApiError(400, "Uploaded file could not be verified");
  }

  const mimeType = (info as { contentType?: string; content_type?: string }).contentType
    ?? (info as { content_type?: string }).content_type
    ?? null;

  return db.$transaction(async (tx) => {
    const lockedCourses = await tx.$queryRaw<
      Array<{ id: string; status: string }>
    >`
      SELECT "id", "status"
      FROM "Course"
      WHERE "id" = ${courseId}
        AND "companyId" = ${session.companyId}
      FOR UPDATE
    `;

    if (lockedCourses.length === 0) {
      throw new ApiError(404, "Course not found");
    }

    const course = await tx.course.findFirst({
      where: {
        id: courseId,
        companyId: session.companyId,
      },
      select: {
        id: true,
        status: true,
      },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (course.status !== "DRAFT") {
      throw new ApiError(400, "Only draft courses can be modified");
    }

    if (input.lessonId) {
      const lesson = await tx.lesson.findFirst({
        where: {
          id: input.lessonId,
          courseId: course.id,
        },
        select: { id: true },
      });

      if (!lesson) {
        throw new ApiError(404, "Lesson not found in this course");
      }
    }

    const material = await tx.courseMaterial.create({
      data: {
        companyId: session.companyId,
        courseId: course.id,
        lessonId: input.lessonId ?? null,
        uploadedByUserId: session.userId,
        type: input.type,
        title: input.title,
        originalFilename: input.originalFilename ?? null,
        storagePath: input.path,
        resourceType,
        // Private bucket: files are only ever served through short signed URLs.
        secureUrl: `storage://${ACADEMY_BUCKET}/${input.path}`,
        format: verifiedFormat,
        mimeType,
        fileSize: typeof info.size === "number" ? info.size : null,
        durationSeconds: input.durationSeconds ?? null,
      },
    });

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.material.create",
        entity: "CourseMaterial",
        entityId: material.id,
        after: {
          courseId: course.id,
          lessonId: material.lessonId,
          type: material.type,
          title: material.title,
          storagePath: material.storagePath,
        },
      },
    });

    return material;
  });
}


export async function deleteCourseMaterial(
  session: Session,
  courseId: string,
  materialId: string,
) {
  if (!canManageAcademy(session.role)) {
    throw new ApiError(403, "You cannot manage Academy courses");
  }

  return db.$transaction(async (tx) => {
    // Lock the course row so concurrent status changes must wait.
    const courses = await tx.$queryRaw<
      Array<{ id: string; status: string }>
    >`
      SELECT "id", "status"
      FROM "Course"
      WHERE "id" = ${courseId}
        AND "companyId" = ${session.companyId}
      FOR UPDATE
    `;

    const course = courses[0];

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (course.status !== "DRAFT") {
      throw new ApiError(400, "Only draft courses can be modified");
    }

    const material = await tx.courseMaterial.findFirst({
      where: {
        id: materialId,
        courseId: course.id,
        companyId: session.companyId,
      },
    });

    if (!material) {
      throw new ApiError(404, "Course material not found");
    }

    const { error } = await getStorage().from(ACADEMY_BUCKET).remove([material.storagePath]);
    if (error) {
      throw new ApiError(502, "Storage could not delete the uploaded file");
    }

    await tx.auditLog.create({
      data: {
        companyId: session.companyId,
        userId: session.userId,
        action: "academy.material.delete",
        entity: "CourseMaterial",
        entityId: material.id,
        before: {
          courseId: course.id,
          lessonId: material.lessonId,
          title: material.title,
          type: material.type,
          storagePath: material.storagePath,
        },
      },
    });

    await tx.courseMaterial.delete({
      where: { id: material.id },
    });

    return { success: true };
  });
}


export async function getCourseMaterialDownloadUrl(
  session: Session,
  courseId: string,
  materialId: string,
) {
  const course = await db.course.findFirst({
    where: {
      id: courseId,
      companyId: session.companyId,
      ...(canManageAcademy(session.role)
        ? {}
        : { status: "PUBLISHED" }),
    },
    select: { id: true },
  });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  const material = await db.courseMaterial.findFirst({
    where: {
      id: materialId,
      courseId: course.id,
      companyId: session.companyId,
    },
    select: {
      storagePath: true,
      originalFilename: true,
    },
  });

  if (!material) {
    throw new ApiError(404, "Course material not found");
  }

  // Short-lived link, like opsora's 60-second Cloudinary private download URL.
  const { data, error } = await getStorage()
    .from(ACADEMY_BUCKET)
    .createSignedUrl(material.storagePath, 60);

  if (error || !data) {
    throw new ApiError(502, "Could not generate secure material access");
  }

  return data.signedUrl;
}
