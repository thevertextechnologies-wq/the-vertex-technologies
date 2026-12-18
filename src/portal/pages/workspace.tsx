/**
 * The rendering half of each opsora-next page.tsx. Data comes from the
 * matching loader in server/pages/loaders.ts.
 */
import type { ComponentProps } from "react";
import { ArrowLeft, BookOpen, FileQuestion, Video } from "lucide-react";
import Link from "@portal/shims/next-link";
import { modules, brand } from "@portal/config/brand";
import { PageTitle } from "@portal/components/layout/PageTitle";
import { CommandCentre } from "@portal/components/dashboard/CommandCentre";
import { LiveAttendance } from "@portal/components/modules/attendance/LiveAttendance";
import { ShiftsView } from "@portal/components/modules/shifts/ShiftsView";
import { AttendanceView } from "@portal/components/modules/attendance/AttendanceView";
import { PeopleView } from "@portal/components/modules/people/PeopleView";
import { InsightsView } from "@portal/components/modules/insights/InsightsView";
import { AcademyView } from "@portal/components/modules/academy/AcademyView";
import { AcademyManageView } from "@portal/components/modules/academy/AcademyManageView";
import { CoursePlayer } from "@portal/components/modules/academy/CoursePlayer";
import { LessonManager } from "@portal/components/modules/academy/LessonManager";
import { QuizManager } from "@portal/components/modules/academy/QuizManager";
import { CourseMaterialManager } from "@portal/components/modules/academy/CourseMaterialManager";
import { PublishCourseButton } from "@portal/components/modules/academy/PublishCourseButton";
import { ConnectView } from "@portal/components/modules/connect/ConnectView";
import { PulseView } from "@portal/components/modules/pulse/PulseView";
import { AutomationsView } from "@portal/components/modules/workspace/AutomationsView";
import { SettingsView } from "@portal/components/modules/workspace/SettingsView";
import { TasksView } from "@portal/components/modules/tasks/TasksView";
import { ChatView } from "@portal/components/modules/chat/ChatView";
import { TicketsView } from "@portal/components/modules/tickets/TicketsView";
import { Badge } from "@portal/components/ui/primitives";
import { GlassCard } from "@portal/components/ui/GlassCard";
import type { CourseDetail } from "@server/modules/academy/service";
import { ServerPage } from "../ServerPage";

type Props<C extends (...args: never[]) => unknown> = C extends (props: infer P) => unknown ? P : never;

export function DashboardPage() {
  return (
    <ServerPage<ComponentProps<typeof CommandCentre>> name="dashboard">
      {({ data }) => (
        <>
          <LiveAttendance />
          <PageTitle title="Command Centre" subtitle={`Live view of ${data.company} · every team, every branch`} />
          <CommandCentre data={data} />
        </>
      )}
    </ServerPage>
  );
}

export function ShiftsPage() {
  return (
    <ServerPage<Props<typeof ShiftsView>> name="shifts">
      {(props) => (
        <>
          <LiveAttendance />
          <PageTitle
            eyebrow={modules.shifts.name}
            title={modules.shifts.label}
            subtitle="Build, publish and fill shifts in minutes. Know who is actually on site."
          />
          <ShiftsView {...props} />
        </>
      )}
    </ServerPage>
  );
}

export function AttendancePage() {
  return (
    <ServerPage<Props<typeof AttendanceView>> name="attendance">
      {(props) => (
        <>
          <LiveAttendance />
          <PageTitle
            eyebrow={modules.shifts.name}
            title="Attendance"
            subtitle="Review clock-ins, clock-outs, attendance activity and exceptions."
          />
          <AttendanceView {...props} />
        </>
      )}
    </ServerPage>
  );
}

export function PeoplePage() {
  return (
    <ServerPage<Props<typeof PeopleView>> name="people">
      {(props) => (
        <>
          <PageTitle
            eyebrow={modules.people.name}
            title={modules.people.label}
            subtitle="The complete employee lifecycle, from hiring to final settlement."
          />
          <PeopleView {...props} />
        </>
      )}
    </ServerPage>
  );
}

export function InsightsPage() {
  return (
    <ServerPage<ComponentProps<typeof InsightsView>> name="insights">
      {({ data }) => (
        <>
          <LiveAttendance />
          <PageTitle
            eyebrow={modules.insights.name}
            title={modules.insights.label}
            subtitle={`Live analytics for ${data.company}. Showing branches available to your role.`}
          />
          <InsightsView data={data} />
        </>
      )}
    </ServerPage>
  );
}

export function AcademyPage() {
  return (
    <ServerPage<Props<typeof AcademyView>> name="academy">
      {(props) => (
        <>
          <PageTitle
            eyebrow={modules.academy.name}
            title={modules.academy.label}
            subtitle="Company-wide knowledge transfer and staff training."
          />
          <AcademyView {...props} />
        </>
      )}
    </ServerPage>
  );
}

function CourseSkeleton() {
  return (
    <div className="space-y-4">
      <Link href="/academy" className="inline-flex items-center gap-1.5 text-sm text-white/70">
        <ArrowLeft size={15} /> All courses
      </Link>
      <div className="skeleton h-9 w-72 rounded-full" />
      <div className="grid grid-cols-12 gap-4">
        <div className="glass col-span-12 h-72 rounded-[var(--radius-glass)] lg:col-span-3" />
        <div className="glass col-span-12 h-72 rounded-[var(--radius-glass)] lg:col-span-9" />
      </div>
    </div>
  );
}

export function CoursePage({ id }: { id: string }) {
  return (
    <ServerPage<{ course: CourseDetail }> name="academy-course" params={[id]} fallback={<CourseSkeleton />}>
      {({ course }) => (
        <>
          <PageTitle eyebrow={modules.academy.name} title={course.title} subtitle={course.description} />
          <CoursePlayer course={course} />
        </>
      )}
    </ServerPage>
  );
}

export function AcademyManagePage() {
  return (
    <ServerPage<Props<typeof AcademyManageView>> name="academy-manage">
      {(props) => <AcademyManageView {...props} />}
    </ServerPage>
  );
}

type ManageCourse = {
  id: string;
  title: string;
  description: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  passScore: number;
  lessons: (Props<typeof LessonManager>["initialLessons"][number] & {
    id: string;
    order: number;
    title: string;
    content: string;
    durationMinutes: number;
    materials: unknown[];
  })[];
  questions: Props<typeof QuizManager>["initialQuestions"];
  materials: Props<typeof CourseMaterialManager>["initialMaterials"];
};

export function AcademyManageCoursePage({ id }: { id: string }) {
  return (
    <ServerPage<{ course: ManageCourse }> name="academy-manage-course" params={[id]}>
      {({ course }) => (
        <div className="space-y-6">
          <Link
            href="/academy/manage"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-gold-700"
          >
            <ArrowLeft size={15} />
            Back to course management
          </Link>

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-gold-700">Academy course editor</p>
              <h1 className="mt-2 text-2xl font-semibold">{course.title}</h1>
              <p className="mt-1 text-sm text-white/70">{course.description || "No course description provided."}</p>
            </div>

            <div className="flex flex-col items-end gap-3">
              <Badge tone={course.status === "PUBLISHED" ? "green" : course.status === "DRAFT" ? "gold" : "red"}>
                {course.status}
              </Badge>
              <PublishCourseButton
                courseId={course.id}
                status={course.status}
                lessonCount={course.lessons.length}
                questionCount={course.questions.length}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <GlassCard title="Lessons" icon={<BookOpen size={15} />}>
              <p className="text-2xl font-semibold">{course.lessons.length}</p>
            </GlassCard>
            <GlassCard title="Quiz questions" icon={<FileQuestion size={15} />}>
              <p className="text-2xl font-semibold">{course.questions.length}</p>
            </GlassCard>
            <GlassCard title="Materials" icon={<Video size={15} />}>
              <p className="text-2xl font-semibold">{course.materials.length}</p>
            </GlassCard>
            <GlassCard title="Pass score">
              <p className="text-2xl font-semibold">{course.passScore}%</p>
            </GlassCard>
          </div>

          <GlassCard title="Course lessons" icon={<BookOpen size={15} />}>
            {course.lessons.length === 0 ? (
              <p className="py-5 text-sm text-white/65">No lessons have been added yet.</p>
            ) : (
              <div className="space-y-3">
                {course.lessons.map((lesson) => (
                  <div key={lesson.id} className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="font-medium">
                        {lesson.order}. {lesson.title}
                      </h3>
                      <span className="text-xs text-white/65">{lesson.durationMinutes} minutes</span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-white/65">{lesson.content}</p>
                    <p className="mt-2 text-xs text-white/60">{lesson.materials.length} attached materials</p>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>

          <LessonManager courseId={course.id} initialLessons={course.lessons} courseStatus={course.status} />
          <QuizManager courseId={course.id} initialQuestions={course.questions} courseStatus={course.status} />
          <CourseMaterialManager
            courseId={course.id}
            initialMaterials={course.materials}
            lessons={course.lessons.map((lesson) => ({ id: lesson.id, title: lesson.title, order: lesson.order }))}
            courseStatus={course.status}
          />
        </div>
      )}
    </ServerPage>
  );
}

export function ConnectPage() {
  return (
    <ServerPage<Props<typeof ConnectView>> name="connect">
      {(props) => (
        <>
          <PageTitle eyebrow={modules.connect.name} title={modules.connect.label} subtitle="Company announcements and team communication." />
          <ConnectView {...props} />
        </>
      )}
    </ServerPage>
  );
}

export function PulsePage() {
  return (
    <ServerPage<Props<typeof PulseView>> name="pulse">
      {(props) => (
        <>
          <PageTitle eyebrow={modules.pulse.name} title={modules.pulse.label} subtitle="Continuous performance, recognition and employee voice." />
          <PulseView {...props} />
        </>
      )}
    </ServerPage>
  );
}

export function AutomationsPage() {
  return (
    <ServerPage<Record<string, never>> name="automations">
      {() => (
        <>
          <PageTitle
            eyebrow={brand.product}
            title="Automations & AI agents"
            subtitle="No-code When → Then rules and background agents, with a human approving anything important."
          />
          <AutomationsView />
        </>
      )}
    </ServerPage>
  );
}

export function SettingsPage() {
  return (
    <ServerPage<Props<typeof SettingsView>> name="settings">
      {(props) => (
        <>
          <PageTitle eyebrow="Workspace" title="Settings" subtitle="Company, branches, roles and integrations." />
          <SettingsView {...props} />
        </>
      )}
    </ServerPage>
  );
}

export function TasksPage() {
  return (
    <ServerPage<Props<typeof TasksView>> name="tasks">
      {(props) => (
        <>
          <PageTitle
            eyebrow="Vertex Teamwork"
            title="Task boards"
            subtitle={`Who is working on what, what's left, and what to start next. ${brand.assistant} works out the progress.`}
          />
          <TasksView {...props} />
        </>
      )}
    </ServerPage>
  );
}

export function ChatPage() {
  return (
    <ServerPage<Props<typeof ChatView>> name="chat">
      {(props) => (
        <>
          <PageTitle eyebrow="Vertex Teamwork" title="Team chat" subtitle="Private one-to-one and group conversations. Only the people in a chat can read it." />
          <ChatView {...props} />
        </>
      )}
    </ServerPage>
  );
}

export function TicketsPage() {
  return (
    <ServerPage<Props<typeof TicketsView>> name="tickets">
      {(props) => (
        <>
          <PageTitle
            eyebrow="Vertex Teamwork"
            title="Tickets"
            subtitle={`Raise a request, name who should handle it, and follow it to done. ${brand.assistant} tracks the progress.`}
          />
          <TicketsView {...props} />
        </>
      )}
    </ServerPage>
  );
}
