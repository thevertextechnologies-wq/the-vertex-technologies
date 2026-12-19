import { useEffect, type ReactNode } from "react";
import { BrandBackground } from "@portal/components/brand/BrandBackground";
import { AppShell } from "@portal/components/layout/AppShell";
import { UserChip } from "@portal/components/layout/UserChip";
import { brand } from "@portal/config/brand";
import { RouterProvider, usePortalRouter } from "./router";
import { NotFoundView } from "./ServerPage";
import * as Auth from "./pages/auth";
import * as W from "./pages/workspace";

type Match = { title: string; auth?: boolean; render: (params: string[]) => ReactNode };

/** Route table: [pattern, page]. `:id` segments are passed to the page. */
const routes: [string, Match][] = [
  ["/login", { title: "Sign in", auth: true, render: () => <Auth.LoginPage /> }],
  ["/forgot-password", { title: "Forgot password", auth: true, render: () => <Auth.ForgotPasswordPage /> }],
  ["/reset-password", { title: "Reset password", auth: true, render: () => <Auth.ResetPasswordPage /> }],
  ["/change-password", { title: "Change password", auth: true, render: () => <Auth.ChangePasswordPage /> }],
  ["/verify-email", { title: "Verify your email", auth: true, render: () => <Auth.VerifyEmailPage /> }],
  ["/accept-invitation", { title: "Accept invitation", auth: true, render: () => <Auth.AcceptInvitationPage /> }],
  ["/dashboard", { title: "Command Centre", render: () => <W.DashboardPage /> }],
  ["/shifts", { title: "Scheduler & Attendance", render: () => <W.ShiftsPage /> }],
  ["/attendance", { title: "Attendance", render: () => <W.AttendancePage /> }],
  ["/people", { title: "HR Management", render: () => <W.PeoplePage /> }],
  ["/insights", { title: "Analytics", render: () => <W.InsightsPage /> }],
  ["/academy/manage/:id", { title: "Course Editor", render: ([id]) => <W.AcademyManageCoursePage key={id} id={id} /> }],
  ["/academy/manage", { title: "Manage Academy", render: () => <W.AcademyManagePage /> }],
  ["/academy/:id", { title: "Course", render: ([id]) => <W.CoursePage key={id} id={id} /> }],
  ["/academy", { title: "eLearning", render: () => <W.AcademyPage /> }],
  ["/connect", { title: "News & Communication", render: () => <W.ConnectPage /> }],
  ["/pulse", { title: "Feedback & Reviews", render: () => <W.PulsePage /> }],
  ["/automations", { title: "Automations & AI agents", render: () => <W.AutomationsPage /> }],
  ["/settings", { title: "Settings", render: () => <W.SettingsPage /> }],
  ["/tasks", { title: "Task boards", render: () => <W.TasksPage /> }],
  ["/chat", { title: "Team chat", render: () => <W.ChatPage /> }],
  ["/tickets", { title: "Tickets", render: () => <W.TicketsPage /> }],
];

function matchRoute(pathname: string): { match: Match; params: string[] } | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  for (const [pattern, match] of routes) {
    const a = pattern.split("/");
    const b = path.split("/");
    if (a.length !== b.length) continue;
    const params: string[] = [];
    if (a.every((seg, i) => (seg.startsWith(":") ? (params.push(decodeURIComponent(b[i])), true) : seg === b[i]))) {
      return { match, params };
    }
  }
  return null;
}

function Screen() {
  const { pathname } = usePortalRouter();
  const found = matchRoute(pathname);

  useEffect(() => {
    document.title = `${found?.match.title ?? "Not found"} · ${brand.product}`;
  }, [found?.match.title]);

  if (found?.match.auth) return <>{found.match.render(found.params)}</>;
  return (
    <AppShell user={<UserChip />}>{found ? found.match.render(found.params) : <NotFoundView />}</AppShell>
  );
}

export function App() {
  return (
    <RouterProvider>
      <BrandBackground />
      <Screen />
    </RouterProvider>
  );
}
