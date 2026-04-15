import {
  BarChart3,
  Building2,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  Settings,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCircle2,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AppLayout({ title, subtitle, children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, token } = useAuth();

  const adminEmail = localStorage.getItem("admin_email") || "admin@risksystem.com";
  const adminUsername = localStorage.getItem("admin_username") || "Admin";
  const bankName = localStorage.getItem("bank_name") || "Bank Not Set";
  const branchName = localStorage.getItem("branch_name") || "Branch Not Set";

  const navItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Prediction Studio",
      path: "/predict",
      icon: ShieldCheck,
    },
    {
      label: "Analytics",
      path: "/analytics",
      icon: BarChart3,
    },
    {
      label: "Upload Dataset",
      path: "/upload-dataset",
      icon: Upload,
    },
    {
      label: "Feedback",
      path: "/feedback",
      icon: MessageSquareText,
    },
    {
      label: "Profile & Settings",
      path: "/profile",
      icon: Settings,
    },
  ];

  const handleLogout = () => {
    logout();
    localStorage.removeItem("admin_email");
    localStorage.removeItem("admin_username");
    localStorage.removeItem("bank_name");
    localStorage.removeItem("branch_name");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-slate-900/95 xl:flex xl:flex-col">
          <div className="border-b border-white/10 px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
                <Sparkles size={22} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-400/80">
                  Admin Platform
                </p>
                <h1 className="text-xl font-semibold text-white">Risk System</h1>
              </div>
            </div>
          </div>

          <div className="px-4 py-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-400">
                  <UserCircle2 size={22} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{adminUsername}</p>
                  <p className="truncate text-xs text-slate-400">{adminEmail}</p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-900/70 px-3 py-3">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Bank
                </p>
                <div className="mt-2 flex items-start gap-2">
                  <Building2 size={16} className="mt-0.5 text-cyan-400" />
                  <div>
                    <p className="text-sm font-medium text-cyan-400 break-words">
                      {bankName}
                    </p>
                    <p className="mt-1 text-xs text-slate-400 break-words">
                      {branchName}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 px-4 py-2">
            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-cyan-500 text-slate-950"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="border-t border-white/10 p-4">
            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-red-400"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
            <div className="flex flex-col gap-5 px-6 py-6 lg:px-10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm text-cyan-400">Secure Financial Intelligence Workspace</p>
                  <h2 className="mt-1 text-3xl font-semibold text-white">{title}</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                    {subtitle}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Logged In User
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">{adminUsername}</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Session Status
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {token ? "Authenticated" : "Inactive"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-6 py-8 lg:px-10">{children}</main>
        </div>
      </div>
    </div>
  );
}

export default AppLayout;