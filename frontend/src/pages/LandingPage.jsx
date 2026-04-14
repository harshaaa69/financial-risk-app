import { ArrowRight, ShieldCheck, ChartNoAxesCombined, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-lg font-semibold tracking-tight text-white">
            Financial Risk App
          </Link>

          <nav className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/5"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.2),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(59,130,246,0.18),_transparent_25%)]" />
          <div className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300">
                ML Model to Detect Vulnerability of a Financial Institution
              </div>

              <h1 className="max-w-2xl text-5xl font-semibold leading-tight text-white">
                Detect institution-wide financial risk with smarter analytics.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                A modern admin platform that predicts risky customers, estimates default probability,
                and measures institutional vulnerability through intelligent dashboards and explainable models.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
                >
                  Create Admin Account
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/login"
                  className="rounded-2xl border border-white/10 px-5 py-3 font-medium text-slate-100 transition hover:border-cyan-400/40 hover:bg-white/5"
                >
                  Admin Login
                </Link>
              </div>
            </div>

            <div className="grid gap-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="mb-4 text-sm text-slate-400">Platform Overview</div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-900/80 p-5">
                    <div className="text-sm text-slate-400">Risk Monitoring</div>
                    <div className="mt-2 text-3xl font-semibold text-white">24/7</div>
                  </div>
                  <div className="rounded-2xl bg-slate-900/80 p-5">
                    <div className="text-sm text-slate-400">Admin Access</div>
                    <div className="mt-2 text-3xl font-semibold text-white">Secure</div>
                  </div>
                  <div className="rounded-2xl bg-slate-900/80 p-5">
                    <div className="text-sm text-slate-400">Predictions</div>
                    <div className="mt-2 text-3xl font-semibold text-white">Real-Time</div>
                  </div>
                  <div className="rounded-2xl bg-slate-900/80 p-5">
                    <div className="text-sm text-slate-400">Insights</div>
                    <div className="mt-2 text-3xl font-semibold text-white">Explainable</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <ShieldCheck className="mb-4 text-cyan-400" size={28} />
              <h3 className="text-xl font-semibold text-white">Admin-Only Access</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Restrict the platform to authorized admins with secure authentication and protected workflows.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <ChartNoAxesCombined className="mb-4 text-cyan-400" size={28} />
              <h3 className="text-xl font-semibold text-white">Risk Intelligence</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Analyze customer data, detect risky profiles, and evaluate vulnerability across the institution.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <Lock className="mb-4 text-cyan-400" size={28} />
              <h3 className="text-xl font-semibold text-white">Transparent Decisions</h3>
              <p className="mt-3 leading-7 text-slate-300">
                Support lending decisions with interpretable outputs, clear risk levels, and meaningful explanations.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default LandingPage