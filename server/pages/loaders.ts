/**
 * The data half of each opsora-next page.tsx, ported 1:1. The JSX half lives
 * in src/portal/pages/*.tsx.
 */
import { redirect } from "../next-shim.js";
import { db } from "../db.js";
import { hasFeature, hasRole } from "../auth/session.js";
import { getDashboard } from "../modules/insights/service.js";
import { getShiftsBoard } from "../modules/shifts/service.js";
import { getAttendanceEmployees, getAttendanceRecords } from "../modules/attendance/service.js";
import { getAttendanceDay } from "../modules/attendance/day.js";
import { listEmployees } from "../modules/people/service.js";
import { listLeaveRequests } from "../modules/people/leave-service.js";
import type { EmployeeStatus, LeaveRequest, LeaveType, Person } from "../modules/people/types.js";
import { getCourse, getManageCourse, listCourses } from "../modules/academy/service.js";
import { listPosts } from "../modules/connect/service.js";
import { sentimentDemo } from "../modules/pulse/demo.js";
import { listGoalRecipients, listGoals } from "../modules/pulse/goals.js";
import { getPulseStats, getTeamRatings, listReviewRecipients, listReviews } from "../modules/pulse/service.js";
import { listReviewCycles } from "../modules/pulse/cycles.js";
import { listBoards, visibleBoards } from "../modules/tasks/service.js";
import { listRooms } from "../modules/chat/service.js";
import { listTickets } from "../modules/tickets/service.js";
import { companyPeople, peopleWithoutLogin } from "../modules/work/people.js";
import { featureOff, notFoundPage, props, type PageLoader } from "./index.js";

// ---------- shared date helpers (from shifts/page.tsx and attendance/page.tsx) ----------

function getDateKey(date: Date, timezone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const getPart = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${getPart("year")}-${getPart("month")}-${getPart("day")}`;
}

function addCalendarDays(dateKey: string, days: number) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

function getZonedDayStart(dateKey: string, timezone: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const approximate = Date.UTC(year, month - 1, day);
  let low = approximate - 36 * 60 * 60 * 1000;
  let high = approximate + 36 * 60 * 60 * 1000;
  while (getDateKey(new Date(low), timezone) >= dateKey) low -= 24 * 60 * 60 * 1000;
  while (getDateKey(new Date(high), timezone) < dateKey) high += 24 * 60 * 60 * 1000;
  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2);
    if (getDateKey(new Date(middle), timezone) >= dateKey) high = middle;
    else low = middle;
  }
  return new Date(high);
}

/** Monday 00:00 → next Monday 00:00 in the company's timezone. */
function getCurrentCompanyWeek(timezone: string) {
  const todayKey = getDateKey(new Date(), timezone);
  const [year, month, day] = todayKey.split("-").map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const daysSinceMonday = (weekday + 6) % 7;
  const mondayKey = addCalendarDays(todayKey, -daysSinceMonday);
  const nextMondayKey = addCalendarDays(mondayKey, 7);
  return { from: getZonedDayStart(mondayKey, timezone), to: getZonedDayStart(nextMondayKey, timezone) };
}

async function companyTimezone(companyId: string) {
  const company = await db.company.findUnique({ where: { id: companyId }, select: { timezone: true } });
  if (!company) redirect("/dashboard");
  return company.timezone || "Asia/Karachi";
}

const isAdmin = (role: string) => role === "OWNER" || role === "ADMIN";

// ---------- people/page.tsx helpers ----------

function formatLeaveDate(date: Date) {
  return new Intl.DateTimeFormat("en-PK", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}

function calculateLeaveDays(startDate: Date, endDate: Date) {
  const start = Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), startDate.getUTCDate());
  const end = Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate());
  return Math.floor((end - start) / 86400000) + 1;
}

// ---------- loaders ----------

const dashboard: PageLoader = async ({ session }) => {
  if (!hasRole(session, "MANAGER")) redirect("/people");
  const data = await getDashboard(session);
  return props({ data });
};

const shifts: PageLoader = async ({ session }) => {
  if (!hasFeature(session, "shifts")) return featureOff("shifts", hasRole(session, "ADMIN"));
  const timezone = await companyTimezone(session.companyId);
  const { from, to } = getCurrentCompanyWeek(timezone);
  const data = await getShiftsBoard(session.companyId, session.userId, session.role, session.employeeId, from, to);
  return props({ data, canSelfClockIn: Boolean(session.employeeId), canManage: session.role !== "EMPLOYEE" });
};

const attendance: PageLoader = async ({ session }) => {
  if (!hasFeature(session, "shifts")) return featureOff("shifts", hasRole(session, "ADMIN"));
  const timezone = await companyTimezone(session.companyId);
  const { from, to } = getCurrentCompanyWeek(timezone);

  const employees =
    session.role === "EMPLOYEE" ? [] : await getAttendanceEmployees(session.companyId, session.userId, session.role);

  const [data, day] = await Promise.all([
    getAttendanceRecords(session.companyId, session.userId, session.role, session.employeeId, { from, to, page: 1, limit: 25 }),
    getAttendanceDay(session.companyId, session.userId, session.role, session.employeeId, {}),
  ]);

  const initialQuery = new URLSearchParams({ from: from.toISOString(), to: to.toISOString(), page: "1", limit: "25" }).toString();

  return props({ data, initialQuery, day, canSeeTeam: session.role !== "EMPLOYEE", timezone, employees });
};

const people: PageLoader = async ({ session }) => {
  if (!hasFeature(session, "people")) return featureOff("people", hasRole(session, "ADMIN"));

  const canSeePay = isAdmin(session.role);
  const canManageLeave = ["OWNER", "ADMIN", "MANAGER"].includes(session.role);

  const managerLocationIds =
    session.role === "MANAGER"
      ? (
          await db.managerScope.findMany({
            where: { userId: session.userId, location: { companyId: session.companyId } },
            select: { locationId: true },
          })
        ).map((scope) => scope.locationId)
      : [];

  const [employees, locations, departments, leaveRequests] = await Promise.all([
    listEmployees(session.companyId, undefined, session.role, session.userId, session.employeeId ?? undefined),
    session.role === "EMPLOYEE"
      ? Promise.resolve([])
      : db.location.findMany({
          where: { companyId: session.companyId, ...(session.role === "MANAGER" ? { id: { in: managerLocationIds } } : {}) },
          select: { id: true, name: true },
          orderBy: { name: "asc" },
        }),
    session.role === "EMPLOYEE"
      ? Promise.resolve([])
      : db.department.findMany({
          where: {
            companyId: session.companyId,
            ...(session.role === "MANAGER"
              ? { employees: { some: { companyId: session.companyId, locationId: { in: managerLocationIds } } } }
              : {}),
          },
          select: { id: true, name: true },
          orderBy: { name: "asc" },
        }),
    listLeaveRequests(session.companyId, session.role, session.userId, session.employeeId ?? undefined),
  ]);

  const peopleList: Person[] = employees.map((employee) => ({
    id: employee.id,
    workScheduleId: employee.workScheduleId,
    attendancePolicyId: employee.attendancePolicyId,
    name: `${employee.firstName} ${employee.lastName}`.trim(),
    jobTitle: employee.jobTitle ?? "Not specified",
    branch: employee.location?.name ?? "Not assigned",
    department: employee.department?.name ?? "Not assigned",
    phone: employee.phone ?? "",
    email: employee.email ?? "",
    joined: employee.hireDate.toISOString(),
    status: ({ ACTIVE: "Active", ON_LEAVE: "On leave", EXITED: "Exited" } as Record<string, EmployeeStatus>)[employee.status],
    manager: employee.manager ? `${employee.manager.firstName} ${employee.manager.lastName}`.trim() : "Not assigned",
    salaryPKR: canSeePay && "monthlySalary" in employee ? (employee.monthlySalary as number | null) : null,
    leaveLeft: null,
    attendance: null,
    rating: null,
    documents: [],
    avatarUrl: employee.user?.avatarUrl ?? null,
  }));

  const leave: LeaveRequest[] = leaveRequests.map((request) => ({
    id: request.id,
    employee: `${request.employee.firstName} ${request.employee.lastName}`.trim(),
    type: request.type as LeaveType,
    from: formatLeaveDate(request.startDate),
    to: formatLeaveDate(request.endDate),
    days: calculateLeaveDays(request.startDate, request.endDate),
    reason: request.reason ?? "No reason provided",
    status: request.status === "PENDING" ? "Pending" : request.status === "APPROVED" ? "Approved" : "Rejected",
  }));

  return props({
    people: peopleList,
    leave,
    canSeePay,
    canManageLeave,
    canManageEmployees: ["OWNER", "ADMIN", "MANAGER"].includes(session.role),
    canManageAttendanceSettings: isAdmin(session.role),
    canCreateAccounts: isAdmin(session.role),
    canCreateAdmins: session.role === "OWNER",
    locations,
    departments,
  });
};

const insights: PageLoader = async ({ session }) => {
  if (!hasFeature(session, "insights")) return featureOff("insights", hasRole(session, "ADMIN"));
  if (!hasRole(session, "MANAGER")) redirect("/people");
  const data = await getDashboard(session);
  return props({ data });
};

const academy: PageLoader = async ({ session }) => {
  if (!hasFeature(session, "academy")) return featureOff("academy", hasRole(session, "ADMIN"));
  const courses = await listCourses(session);
  return props({ courses, canManage: isAdmin(session.role) });
};

const academyCourse: PageLoader = async ({ session, params }) => {
  if (!hasFeature(session, "academy")) return featureOff("academy", hasRole(session, "ADMIN"));
  const course = params[0] ? await getCourse(session, params[0]) : null;
  if (!course) return notFoundPage();
  return props({ course });
};

const academyManage: PageLoader = async ({ session }) => {
  if (!hasFeature(session, "academy")) return featureOff("academy", hasRole(session, "ADMIN"));
  if (!isAdmin(session.role)) redirect("/academy");
  const courses = await listCourses(session);
  return props({ courses });
};

const academyManageCourse: PageLoader = async ({ session, params }) => {
  if (!hasFeature(session, "academy")) return featureOff("academy", hasRole(session, "ADMIN"));
  if (!isAdmin(session.role)) redirect("/academy");
  if (!params[0]) return notFoundPage();
  try {
    const course = await getManageCourse(session, params[0]);
    return props({ course });
  } catch {
    return notFoundPage();
  }
};

const connect: PageLoader = async ({ session }) => {
  if (!hasFeature(session, "connect")) return featureOff("connect", hasRole(session, "ADMIN"));
  const [posts, locations] = await Promise.all([
    listPosts(session),
    session.role === "EMPLOYEE"
      ? Promise.resolve([])
      : db.location.findMany({
          where: {
            companyId: session.companyId,
            ...(session.role === "MANAGER" ? { managers: { some: { userId: session.userId } } } : {}),
          },
          select: { id: true, name: true },
          orderBy: { name: "asc" },
        }),
  ]);
  return props({ posts, locations, role: session.role });
};

const pulse: PageLoader = async ({ session, search }) => {
  if (!hasFeature(session, "pulse")) return featureOff("pulse", hasRole(session, "ADMIN"));
  const selectedCycleId = search.get("cycleId")?.trim() || undefined;

  const [reviews, recipients, goals, goalRecipients, teamRatings, pulseStats, reviewCycles] = await Promise.all([
    listReviews(session, selectedCycleId),
    listReviewRecipients(session),
    listGoals(session),
    listGoalRecipients(session),
    getTeamRatings(session),
    getPulseStats(session),
    listReviewCycles(session),
  ]);

  const feedback = reviews.map((review) => ({
    id: review.id,
    to: `${review.reviewee.firstName} ${review.reviewee.lastName}`,
    toRole: review.reviewee.jobTitle ?? "",
    from: "reviewerName" in review ? review.reviewerName : `${review.reviewer.firstName} ${review.reviewer.lastName}`,
    when: new Date(review.createdAt).toLocaleDateString(),
    type: ({ MANAGER: "Manager", PEER: "Peer", SELF: "Self", RECOGNITION: "Recognition" } as const)[
      review.type as "MANAGER" | "PEER" | "SELF" | "RECOGNITION"
    ],
    rating: review.rating,
    good: review.strengths ?? "",
    better: review.improvements ?? undefined,
  }));

  const goalItems = goals.map((goal) => ({
    id: goal.id,
    employeeId: goal.employeeId,
    employeeName: `${goal.employee.firstName} ${goal.employee.lastName}`,
    title: goal.title,
    progress: goal.progress,
    due: goal.dueDate ? new Date(goal.dueDate).toLocaleDateString() : "—",
  }));

  return props({
    feedback,
    team: teamRatings,
    goals: goalItems,
    goalRecipients,
    sentiment: sentimentDemo,
    recipients,
    pulseStats,
    reviewCycles: reviewCycles.map((cycle) => ({
      id: cycle.id,
      name: cycle.name,
      startsAt: cycle.startsAt.toISOString(),
      endsAt: cycle.endsAt.toISOString(),
      closedAt: cycle.closedAt?.toISOString() ?? null,
      isArchived: cycle.isArchived,
      archivedAt: cycle.archivedAt?.toISOString() ?? null,
      reviewsCount: cycle.reviewsCount,
      employeesReviewed: cycle.employeesReviewed,
      eligibleEmployees: cycle.eligibleEmployees,
    })),
    selectedCycleId: selectedCycleId ?? "",
    role: session.role,
  });
};

const automations: PageLoader = async ({ session }) => {
  if (!hasRole(session, "MANAGER")) redirect("/people");
  if (!hasFeature(session, "automations")) return featureOff("automations", hasRole(session, "ADMIN"));
  return props({});
};

const settings: PageLoader = async ({ session, search }) => {
  return props({
    canManage: isAdmin(session.role),
    isOwner: session.role === "OWNER",
    initialTab: search.get("tab") ?? undefined,
  });
};

const tasks: PageLoader = async ({ session, search }) => {
  if (!hasFeature(session, "tasks")) return featureOff("tasks", hasRole(session, "ADMIN"));
  const [boards, peopleList] = await Promise.all([listBoards(session), companyPeople(session.companyId)]);
  return props({
    boards,
    people: peopleList,
    canCreate: hasRole(session, "MANAGER"),
    me: session.userId,
    initialBoardId: search.get("board")?.trim() || null,
  });
};

const chat: PageLoader = async ({ session }) => {
  if (!hasFeature(session, "chat")) return featureOff("chat", hasRole(session, "ADMIN"));
  const [rooms, peopleList] = await Promise.all([listRooms(session), companyPeople(session.companyId)]);
  const pending = await peopleWithoutLogin(session.companyId, peopleList.map((p) => p.userId));
  return props({
    rooms,
    people: peopleList.filter((p) => p.userId !== session.userId),
    isOwner: session.role === "OWNER",
    pending,
    company: session.company,
  });
};

const tickets: PageLoader = async ({ session, search }) => {
  if (!hasFeature(session, "tickets")) return featureOff("tickets", hasRole(session, "ADMIN"));
  const [ticketList, peopleList, cards] = await Promise.all([
    listTickets(session),
    companyPeople(session.companyId),
    // Task cards this user can link a ticket to (only boards they can see).
    hasFeature(session, "tasks")
      ? db.taskCard.findMany({
          where: { companyId: session.companyId, status: { not: "DONE" }, board: visibleBoards(session) },
          orderBy: { updatedAt: "desc" },
          take: 100,
          select: { id: true, title: true, board: { select: { name: true } } },
        })
      : Promise.resolve([]),
  ]);
  const pending = await peopleWithoutLogin(session.companyId, peopleList.map((p) => p.userId));
  return props({
    tickets: ticketList,
    people: peopleList,
    pending,
    cards: cards.map((c) => ({ id: c.id, label: `${c.title} · ${c.board.name}` })),
    me: session.userId,
    isManager: hasRole(session, "MANAGER"),
    initialTicketId: search.get("ticket")?.trim() || null,
  });
};

export const pageLoaders: Record<string, PageLoader> = {
  dashboard,
  shifts,
  attendance,
  people,
  insights,
  academy,
  "academy-course": academyCourse,
  "academy-manage": academyManage,
  "academy-manage-course": academyManageCourse,
  connect,
  pulse,
  automations,
  settings,
  tasks,
  chat,
  tickets,
};
