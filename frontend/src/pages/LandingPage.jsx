import { ArrowRight, BarChart3, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function LandingPage() {
  const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Prediction", href: "#prediction-preview" },
  { label: "Analytics", href: "#analytics-preview" },
  { label: "FAQ", href: "#faq" },
];
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 scroll-smooth">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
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

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/5"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.18),_transparent_30%),radial-gradient(circle_at_80%_20%,_rgba(59,130,246,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.08),_transparent_22%)]" />

          <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                <ShieldCheck size={16} />
                ML Model to Detect Vulnerability of a Financial Institution
              </div>

              <h2 className="mt-8 max-w-4xl text-5xl font-semibold leading-tight text-white sm:text-6xl">
                Predict financial risk with a modern admin-first intelligence platform.
              </h2>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                A secure web platform built for financial institutions to evaluate customer risk,
                estimate default probability, monitor institutional vulnerability and explain
                every prediction through a clean analytics-driven admin experience.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
                >
                  Create Admin Account
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/login"
                  className="rounded-2xl border border-white/10 px-6 py-3 font-medium text-slate-100 transition hover:border-cyan-400/40 hover:bg-white/5"
                >
                  Admin Login
                </Link>

                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 rounded-2xl px-2 py-3 text-slate-300 transition hover:text-cyan-400"
                >
                  Explore Platform
                  <ChevronDown size={18} />
                </a>
              </div>

              <div className="mt-12 grid max-w-2xl gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Prediction Engine</p>
                  <p className="mt-3 text-2xl font-semibold text-white">AI Ready</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Admin Workspace</p>
                  <p className="mt-3 text-2xl font-semibold text-white">Secure</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-400">Risk Visibility</p>
                  <p className="mt-3 text-2xl font-semibold text-white">Real-Time</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 top-10 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />
              <div className="absolute -right-6 bottom-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                      Platform Snapshot
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">
                      Financial Intelligence Console
                    </h3>
                  </div>
                  <div className="rounded-2xl bg-cyan-500/15 px-4 py-2 text-sm font-medium text-cyan-300">
                    Active
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-sm text-slate-400">Institution Vulnerability</p>
                    <p className="mt-3 text-4xl font-semibold text-white">67%</p>
                    <p className="mt-2 text-sm text-amber-300">Moderate / High</p>
                  </div>

                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-sm text-slate-400">Prediction Accuracy Layer</p>
                    <p className="mt-3 text-4xl font-semibold text-white">ML</p>
                    <p className="mt-2 text-sm text-cyan-300">Explainable output</p>
                  </div>

                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-sm text-slate-400">Admin Monitoring</p>
                    <p className="mt-3 text-4xl font-semibold text-white">24/7</p>
                    <p className="mt-2 text-sm text-cyan-300">Centralized control</p>
                  </div>

                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-sm text-slate-400">Risk Classes</p>
                    <p className="mt-3 text-4xl font-semibold text-white">3</p>
                    <p className="mt-2 text-sm text-cyan-300">Low / Medium / High</p>
                  </div>
                </div>

                <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/60 p-5">
                  <p className="text-sm leading-7 text-slate-400">
                    Built for secure admin usage, prediction transparency, portfolio risk visibility
                    and institution-level decision support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
  id="overview"
  className="mx-auto max-w-7xl px-6 py-24"
>
  <div className="text-center">
    <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
      Platform Overview
    </p>
    <h3 className="mt-4 text-4xl font-semibold text-white">
      A complete financial risk intelligence system
    </h3>
    <p className="mt-6 mx-auto max-w-3xl text-lg text-slate-400 leading-8">
      Designed for financial institutions, this platform enables secure admin-based
      risk evaluation, real-time predictions, explainable outputs and data-driven
      insights through a unified intelligent dashboard.
    </p>
  </div>

  <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Admin Dashboard
      </h4>
      <p className="mt-3 text-sm text-slate-400 leading-6">
        Centralized workspace for monitoring institutional risk, tracking
        performance and managing system-level insights.
      </p>
    </div>

    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Risk Prediction Engine
      </h4>
      <p className="mt-3 text-sm text-slate-400 leading-6">
        Machine learning-based system that classifies customer risk into
        Low, Medium and High categories with predictive intelligence.
      </p>
    </div>

    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Explainable AI
      </h4>
      <p className="mt-3 text-sm text-slate-400 leading-6">
        Every prediction includes clear reasoning, showing how factors like
        income, credit score and loan influence the result.
      </p>
    </div>

    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Analytics Dashboard
      </h4>
      <p className="mt-3 text-sm text-slate-400 leading-6">
        Visualize trends, risk distribution and key metrics through
        interactive charts and intelligent summaries.
      </p>
    </div>

    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Dataset Flexibility
      </h4>
      <p className="mt-3 text-sm text-slate-400 leading-6">
        Use built-in datasets or upload custom CSV files to train and evaluate
        financial risk models specific to your institution.
      </p>
    </div>

    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Feedback System
      </h4>
      <p className="mt-3 text-sm text-slate-400 leading-6">
        Collect admin feedback to continuously improve prediction quality,
        system usability and analytical accuracy.
      </p>
    </div>
  </div>
</section>
        <section
  id="features"
  className="mx-auto max-w-7xl px-6 py-24"
>
  <div className="text-center">
    <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
      Core Features
    </p>
    <h3 className="mt-4 text-4xl font-semibold text-white">
      Powerful tools built for financial risk intelligence
    </h3>
    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
      The platform combines secure administration, machine learning prediction,
      explainable output, visual analytics and feedback-driven improvement into
      one modern financial intelligence environment.
    </p>
  </div>

  <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
        <ShieldCheck size={22} />
      </div>
      <h4 className="mt-5 text-xl font-semibold text-white">
        Secure Admin Access
      </h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Authorized admins can securely log in, manage platform workflows and
        access institution-specific risk intelligence.
      </p>
    </div>

    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
        <Sparkles size={22} />
      </div>
      <h4 className="mt-5 text-xl font-semibold text-white">
        AI-Powered Prediction
      </h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Predict customer-level financial risk using intelligent models that
        classify risk into low, medium and high categories.
      </p>
    </div>

    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
        <BarChart3 size={22} />
      </div>
      <h4 className="mt-5 text-xl font-semibold text-white">
        Analytics Dashboard
      </h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        View trends, distribution patterns, institution exposure and model-driven
        insights through a modern analytics interface.
      </p>
    </div>

    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
        <ChevronDown size={22} />
      </div>
      <h4 className="mt-5 text-xl font-semibold text-white">
        CSV Upload Support
      </h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Institutions can upload their own financial datasets to make the platform
        more flexible and aligned to their internal environment.
      </p>
    </div>

    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
        <ArrowRight size={22} />
      </div>
      <h4 className="mt-5 text-xl font-semibold text-white">
        Prediction Studio
      </h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Run real-time predictions through a dedicated workspace built for customer
        evaluation, confidence scoring and decision support.
      </p>
    </div>

    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
        <ShieldCheck size={22} />
      </div>
      <h4 className="mt-5 text-xl font-semibold text-white">
        Explainable Results
      </h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Every prediction is supported by interpretable reasoning so admins can
        understand why the model reached a given conclusion.
      </p>
    </div>

    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
        <Sparkles size={22} />
      </div>
      <h4 className="mt-5 text-xl font-semibold text-white">
        Bank-Specific Workspace
      </h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Each admin can manage their own institution context, profile settings
        and future bank-specific data workflows.
      </p>
    </div>

    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
        <BarChart3 size={22} />
      </div>
      <h4 className="mt-5 text-xl font-semibold text-white">
        Feedback and Improvement
      </h4>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Capture feedback from admins to continuously improve usability,
        prediction clarity and platform intelligence.
      </p>
    </div>
  </div>
</section>
        <section
  id="workflow"
  className="mx-auto max-w-7xl px-6 py-24"
>
  <div className="text-center">
    <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
      Workflow
    </p>
    <h3 className="mt-4 text-4xl font-semibold text-white">
      How the platform works
    </h3>
    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
      From admin login to intelligent risk prediction and analytics, the platform
      follows a structured workflow designed for clarity, speed and accuracy.
    </p>
  </div>

  <div className="relative mt-20">
    <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/10 lg:block" />

    <div className="space-y-10">
      <div className="relative grid items-center gap-6 lg:grid-cols-2">
        <div className="lg:pr-14">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950">
                1
              </div>
              <div>
                <h4 className="text-2xl font-semibold text-white">
                  Admin Authentication
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Admin logs into the platform using secure credentials to access the
                  personalized financial workspace and institution-specific controls.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block" />

        <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 lg:block" />
      </div>

      <div className="relative grid items-center gap-6 lg:grid-cols-2">
        <div className="hidden lg:block" />

        <div className="lg:pl-14">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950">
                2
              </div>
              <div>
                <h4 className="text-2xl font-semibold text-white">
                  Dataset Selection
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Admin can use the default institutional dataset or upload a custom
                  CSV dataset aligned to their own financial environment.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 lg:block" />
      </div>

      <div className="relative grid items-center gap-6 lg:grid-cols-2">
        <div className="lg:pr-14">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950">
                3
              </div>
              <div>
                <h4 className="text-2xl font-semibold text-white">
                  Data Processing
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  The system preprocesses key financial attributes such as income,
                  credit score, loan values and customer demographics.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block" />

        <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 lg:block" />
      </div>

      <div className="relative grid items-center gap-6 lg:grid-cols-2">
        <div className="hidden lg:block" />

        <div className="lg:pl-14">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950">
                4
              </div>
              <div>
                <h4 className="text-2xl font-semibold text-white">
                  Risk Prediction
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Machine learning models classify customers into Low, Medium
                  or High-risk categories with associated probability estimates.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 lg:block" />
      </div>

      <div className="relative grid items-center gap-6 lg:grid-cols-2">
        <div className="lg:pr-14">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950">
                5
              </div>
              <div>
                <h4 className="text-2xl font-semibold text-white">
                  Explainable Output
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Each prediction is supported with interpretable reasoning so admins
                  can understand which financial variables influenced the decision.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block" />

        <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 lg:block" />
      </div>

      <div className="relative grid items-center gap-6 lg:grid-cols-2">
        <div className="hidden lg:block" />

        <div className="lg:pl-14">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950">
                6
              </div>
              <div>
                <h4 className="text-2xl font-semibold text-white">
                  Analytics & Monitoring
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  The dashboard provides institutional insights, risk distributions,
                  performance visibility and decision-support analytics.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 lg:block" />
      </div>

      <div className="relative grid items-center gap-6 lg:grid-cols-2">
        <div className="lg:pr-14">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 font-semibold text-slate-950">
                7
              </div>
              <div>
                <h4 className="text-2xl font-semibold text-white">
                  Continuous Feedback
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Admins can submit feedback to improve usability, refine workflows,
                  and support future model and platform enhancements.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block" />

        <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 lg:block" />
      </div>
    </div>
  </div>
</section>
        <section
  id="prediction-preview"
  className="mx-auto max-w-7xl px-6 py-24"
>
  <div className="text-center">
    <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
      Prediction Preview
    </p>
    <h3 className="mt-4 text-4xl font-semibold text-white">
      Real-time risk prediction with explainable output
    </h3>
    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
      The platform allows admins to enter customer financial attributes, run
      machine learning predictions instantly and understand why the model
      classified a profile as low, medium, or high risk.
    </p>
  </div>

  <div className="mt-16 grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
    <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
        Customer Input
      </p>
      <h4 className="mt-3 text-2xl font-semibold text-white">
        Prediction Studio Form
      </h4>

      <div className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm text-slate-300">Annual Income</label>
          <div className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-400">
            50000
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Loan Amount</label>
          <div className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-400">
            25000
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Age</label>
            <div className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-400">
              29
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Credit Score</label>
            <div className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-400">
              640
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-cyan-500 px-4 py-3 text-center font-medium text-slate-950">
          Run Prediction
        </div>
      </div>
    </div>

    <div className="space-y-6">
      <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
              Prediction Output
            </p>
            <h4 className="mt-3 text-2xl font-semibold text-white">
              Customer Risk Assessment
            </h4>
          </div>

          <div className="rounded-full bg-amber-500/15 px-4 py-2 text-sm font-medium text-amber-300">
            Medium Risk
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">Default Probability</p>
            <p className="mt-3 text-4xl font-semibold text-white">48%</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">Decision Guidance</p>
            <p className="mt-3 text-lg font-medium text-white">Proceed With Caution</p>
          </div>
        </div>

        <p className="mt-6 text-sm leading-7 text-slate-400">
          This profile shows moderate exposure based on a combination of credit quality,
          loan burden and repayment-sensitive financial indicators.
        </p>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
          Explanation Layer
        </p>
        <h4 className="mt-3 text-2xl font-semibold text-white">
          Why the model predicted this
        </h4>

        <div className="mt-8 space-y-5">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Income</span>
              <span className="text-cyan-400">37%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800">
              <div className="h-3 w-[37%] rounded-full bg-cyan-400" />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Credit Score</span>
              <span className="text-cyan-400">29%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800">
              <div className="h-3 w-[29%] rounded-full bg-cyan-400" />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Age</span>
              <span className="text-cyan-400">21%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800">
              <div className="h-3 w-[21%] rounded-full bg-cyan-400" />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Loan Amount</span>
              <span className="text-cyan-400">13%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800">
              <div className="h-3 w-[13%] rounded-full bg-cyan-400" />
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm leading-7 text-slate-400">
          The model explanation helps admins understand which financial variables
          contributed most strongly to the predicted outcome, improving confidence
          and transparency in decision support.
        </p>
      </div>
    </div>
  </div>
</section>
<section
  id="analytics-preview"
  className="mx-auto max-w-7xl px-6 py-24"
>
  <div className="text-center">
    <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
      Analytics Preview
    </p>
    <h3 className="mt-4 text-4xl font-semibold text-white">
      Insight-driven analytics for smarter financial decisions
    </h3>
    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
      Beyond prediction, the platform provides institution-level analytics through
      dashboards, trend indicators, and visual summaries that help admins monitor
      exposure and interpret risk patterns with clarity.
    </p>
  </div>

  <div className="mt-16 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
    <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
            Dashboard Metrics
          </p>
          <h4 className="mt-3 text-2xl font-semibold text-white">
            Risk Distribution Overview
          </h4>
        </div>

        <div className="rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-medium text-cyan-300">
          Live Insight
        </div>
      </div>

      <div className="mt-10 space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-300">Low Risk</span>
            <span className="text-white">46%</span>
          </div>
          <div className="h-4 rounded-full bg-slate-800">
            <div className="h-4 w-[46%] rounded-full bg-emerald-400" />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-300">Medium Risk</span>
            <span className="text-white">29%</span>
          </div>
          <div className="h-4 rounded-full bg-slate-800">
            <div className="h-4 w-[29%] rounded-full bg-amber-400" />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-300">High Risk</span>
            <span className="text-white">25%</span>
          </div>
          <div className="h-4 rounded-full bg-slate-800">
            <div className="h-4 w-[25%] rounded-full bg-red-400" />
          </div>
        </div>
      </div>

      <p className="mt-8 text-sm leading-7 text-slate-400">
        Risk distribution helps institutions quickly understand portfolio composition
        and identify whether exposure is concentrated in safer or more vulnerable
        customer groups.
      </p>
    </div>

    <div className="space-y-8">
      <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
          Feature Insight
        </p>
        <h4 className="mt-3 text-2xl font-semibold text-white">
          What influences prediction the most
        </h4>

        <div className="mt-8 space-y-5">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Income</span>
              <span className="text-cyan-400">37%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800">
              <div className="h-3 w-[37%] rounded-full bg-cyan-400" />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Credit Score</span>
              <span className="text-cyan-400">29%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800">
              <div className="h-3 w-[29%] rounded-full bg-cyan-400" />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Age</span>
              <span className="text-cyan-400">21%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800">
              <div className="h-3 w-[21%] rounded-full bg-cyan-400" />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">Loan Amount</span>
              <span className="text-cyan-400">13%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-800">
              <div className="h-3 w-[13%] rounded-full bg-cyan-400" />
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm leading-7 text-slate-400">
          Feature contribution analysis helps admins interpret which variables are
          carrying the strongest influence in model-based financial risk classification.
        </p>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
          Trend Monitoring
        </p>
        <h4 className="mt-3 text-2xl font-semibold text-white">
          Institutional exposure trend
        </h4>

        <div className="mt-10 flex h-52 items-end gap-4">
          <div className="flex flex-1 flex-col items-center gap-3">
            <div className="w-full rounded-t-2xl bg-cyan-400" style={{ height: "88px" }} />
            <span className="text-xs text-slate-400">Jan</span>
          </div>
          <div className="flex flex-1 flex-col items-center gap-3">
            <div className="w-full rounded-t-2xl bg-cyan-400" style={{ height: "112px" }} />
            <span className="text-xs text-slate-400">Feb</span>
          </div>
          <div className="flex flex-1 flex-col items-center gap-3">
            <div className="w-full rounded-t-2xl bg-cyan-400" style={{ height: "104px" }} />
            <span className="text-xs text-slate-400">Mar</span>
          </div>
          <div className="flex flex-1 flex-col items-center gap-3">
            <div className="w-full rounded-t-2xl bg-cyan-400" style={{ height: "136px" }} />
            <span className="text-xs text-slate-400">Apr</span>
          </div>
          <div className="flex flex-1 flex-col items-center gap-3">
            <div className="w-full rounded-t-2xl bg-cyan-400" style={{ height: "124px" }} />
            <span className="text-xs text-slate-400">May</span>
          </div>
          <div className="flex flex-1 flex-col items-center gap-3">
            <div className="w-full rounded-t-2xl bg-cyan-400" style={{ height: "152px" }} />
            <span className="text-xs text-slate-400">Jun</span>
          </div>
        </div>

        <p className="mt-8 text-sm leading-7 text-slate-400">
          Trend visibility helps admins monitor whether financial vulnerability is
          improving or increasing over time, enabling earlier policy intervention.
        </p>
      </div>
    </div>
  </div>
</section>
        <section
  id="faq"
  className="mx-auto max-w-7xl px-6 py-24"
>
  <div className="text-center">
    <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
      FAQ
    </p>
    <h3 className="mt-4 text-4xl font-semibold text-white">
      Frequently asked questions
    </h3>
    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
      Here are answers to some of the most common questions about the platform,
      admin access, datasets, predictions and analytics workflows.
    </p>
  </div>

  <div className="mt-16 grid gap-6 lg:grid-cols-2">
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Who can use this platform?
      </h4>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        This platform is designed primarily for authorized admins of financial
        institutions who need a secure workspace for risk prediction, analytics
        and monitoring.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Can each admin use their own dataset?
      </h4>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        Yes. The platform is designed to support institution-specific or admin-specific
        datasets, allowing flexible analysis based on the financial records available.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Does the system support CSV upload?
      </h4>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        Yes. Admins can upload CSV files to work with their own customer financial
        data and generate predictions aligned with their institution’s environment.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        What kind of prediction does the platform provide?
      </h4>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        The system predicts customer financial risk and classifies records into
        Low, Medium or High-risk categories along with probability-based output.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Is the prediction explainable?
      </h4>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        Yes. The platform includes an explanation layer that highlights which
        financial factors influenced the model’s final prediction.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        What is the institution vulnerability score?
      </h4>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        The vulnerability score represents the overall financial exposure of the
        institution based on observed customer risk patterns and dashboard-level insights.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Can admins edit their profile and bank details?
      </h4>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        Yes. Admins can manage their profile information, bank name, branch name
        and password from the Profile & Settings section.
      </p>
    </div>

    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h4 className="text-xl font-semibold text-white">
        Is feedback supported inside the platform?
      </h4>
      <p className="mt-4 text-sm leading-7 text-slate-400">
        Yes. A dedicated feedback section is available so admins can share
        suggestions, report usability issues and help improve the platform.
      </p>
    </div>
  </div>

  <div className="mt-16 rounded-[32px] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-white/[0.04] to-blue-500/10 p-10 text-center">
    <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
      Ready to explore?
    </p>
    <h4 className="mt-4 text-3xl font-semibold text-white">
      Start using the platform with secure admin access
    </h4>
    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">
      Register your institution workspace, log in as an authorized admin and
      begin analyzing financial risk with machine learning-powered intelligence.
    </p>

    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
      <Link
        to="/register"
        className="rounded-2xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
      >
        Register
      </Link>
      <Link
        to="/login"
        className="rounded-2xl border border-white/10 px-6 py-3 font-medium text-slate-100 transition hover:border-cyan-400/40 hover:bg-white/5"
      >
        Login
      </Link>
    </div>
  </div>
</section>
        <footer className="border-t border-white/10 px-6 py-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-semibold text-white">Risk System</p>
              <p className="mt-1 text-sm text-slate-400">
                Financial intelligence platform for secure admin-driven risk analysis.
              </p>
            </div>

            <div className="flex items-center gap-4 text-sm text-slate-400">
              <Link to="/login" className="transition hover:text-cyan-400">
                Login
              </Link>
              <Link to="/register" className="transition hover:text-cyan-400">
                Register
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default LandingPage;