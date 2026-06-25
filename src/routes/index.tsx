import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  RadarController,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Bar, Doughnut, Line, Radar } from 'react-chartjs-2'
import {
  Activity,
  ArrowUpRight,
  BadgeDollarSign,
  Bell,
  CalendarDays,
  CheckCircle2,
  CircleDot,
  Clock3,
  Flame,
  LayoutDashboard,
  Megaphone,
  MessageSquareText,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UsersRound,
} from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  RadarController,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
)

export const Route = createFileRoute('/')({
  component: Home,
})

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']

const chartText = '#253044'
const mutedGrid = 'rgba(100, 116, 139, 0.16)'

const kpis = [
  {
    label: 'Run-rate revenue',
    value: '$1.47M',
    delta: '+18.6%',
    note: 'vs. last quarter',
    icon: BadgeDollarSign,
    tone: 'from-emerald-400 to-teal-500',
  },
  {
    label: 'Active teammates',
    value: '148',
    delta: '+12',
    note: 'across 9 pods',
    icon: UsersRound,
    tone: 'from-sky-400 to-cyan-500',
  },
  {
    label: 'Release velocity',
    value: '42',
    delta: '+7.4%',
    note: 'shipped items',
    icon: Rocket,
    tone: 'from-orange-400 to-rose-500',
  },
  {
    label: 'Customer activity',
    value: '19.3K',
    delta: '+24.1%',
    note: 'weekly events',
    icon: Activity,
    tone: 'from-violet-400 to-fuchsia-500',
  },
]

const teamRows = [
  ['Growth', '91%', '$384K', '8 launches', 'On track'],
  ['Platform', '86%', '$271K', '14 deploys', 'Watch'],
  ['Success', '94%', '$319K', '1,482 touches', 'Strong'],
  ['Product', '88%', '$246K', '23 interviews', 'On track'],
  ['Ops', '82%', '$153K', '99.2% SLA', 'Watch'],
]

const activityFeed = [
  {
    icon: CheckCircle2,
    title: 'Enterprise renewal cleared finance review',
    time: '12 min ago',
    color: 'text-emerald-600',
  },
  {
    icon: MessageSquareText,
    title: 'Customer council added 37 product notes',
    time: '31 min ago',
    color: 'text-sky-600',
  },
  {
    icon: Flame,
    title: 'Growth pod crossed the weekly pipeline target',
    time: '1 hr ago',
    color: 'text-orange-600',
  },
  {
    icon: ShieldCheck,
    title: 'Security review closed with no blockers',
    time: '2 hrs ago',
    color: 'text-teal-600',
  },
]

const revenueTrend = {
  labels: months,
  datasets: [
    {
      label: 'Revenue',
      data: [124, 139, 148, 171, 166, 194, 213, 238],
      borderColor: '#0f766e',
      backgroundColor: 'rgba(20, 184, 166, 0.18)',
      pointBackgroundColor: '#0f766e',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 3,
      pointRadius: 5,
      fill: true,
      tension: 0.42,
    },
    {
      label: 'Forecast',
      data: [118, 132, 151, 164, 179, 187, 205, 229],
      borderColor: '#fb7185',
      backgroundColor: 'rgba(251, 113, 133, 0.1)',
      pointBackgroundColor: '#fb7185',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 3,
      pointRadius: 5,
      fill: true,
      tension: 0.42,
    },
  ],
}

const teamMomentum = {
  labels: ['Growth', 'Platform', 'Success', 'Product', 'Ops'],
  datasets: [
    {
      label: 'Current score',
      data: [91, 86, 94, 88, 82],
      backgroundColor: [
        '#22c55e',
        '#38bdf8',
        '#f97316',
        '#a78bfa',
        '#f43f5e',
      ],
      borderRadius: 8,
      borderSkipped: false,
    },
  ],
}

const revenueMix = {
  labels: ['Expansion', 'New business', 'Renewals', 'Services'],
  datasets: [
    {
      data: [38, 27, 24, 11],
      backgroundColor: ['#14b8a6', '#fb7185', '#f59e0b', '#60a5fa'],
      borderColor: '#fff7ed',
      borderWidth: 5,
      hoverOffset: 8,
    },
  ],
}

const operatingHealth = {
  labels: ['Quality', 'Speed', 'Focus', 'Coverage', 'Morale', 'Reliability'],
  datasets: [
    {
      label: 'This week',
      data: [87, 82, 79, 91, 85, 93],
      backgroundColor: 'rgba(14, 165, 233, 0.18)',
      borderColor: '#0284c7',
      pointBackgroundColor: '#0284c7',
      borderWidth: 2,
    },
    {
      label: 'Target',
      data: [82, 84, 80, 86, 83, 88],
      backgroundColor: 'rgba(249, 115, 22, 0.12)',
      borderColor: '#f97316',
      pointBackgroundColor: '#f97316',
      borderWidth: 2,
    },
  ],
}

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: chartText,
        boxWidth: 10,
        boxHeight: 10,
        usePointStyle: true,
      },
    },
  },
}

function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <main className="min-h-screen overflow-hidden bg-[#fff7ed] text-slate-900">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(20,184,166,0.22),transparent_28%),radial-gradient(circle_at_82%_8%,rgba(251,113,133,0.2),transparent_26%),linear-gradient(135deg,#fff7ed_0%,#f8fafc_48%,#ecfeff_100%)]" />
      <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-4 sm:px-6 lg:grid-cols-[88px_minmax(0,1fr)] lg:px-8">
        <aside className="hidden rounded-[28px] border border-white/70 bg-white/70 p-4 shadow-xl shadow-teal-900/5 backdrop-blur lg:flex lg:min-h-[calc(100vh-2rem)] lg:flex-col lg:items-center lg:justify-between">
          <div className="flex flex-col items-center gap-5">
            <div className="grid size-12 place-items-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-950/20">
              <LayoutDashboard className="size-6" />
            </div>
            {[Search, CalendarDays, TrendingUp, Bell].map((Icon) => (
              <button
                aria-label="Dashboard tool"
                className="grid size-11 place-items-center rounded-2xl text-slate-500 transition hover:bg-white hover:text-slate-950 hover:shadow-md"
                key={Icon.name}
              >
                <Icon className="size-5" />
              </button>
            ))}
          </div>
          <div className="grid size-11 place-items-center rounded-2xl bg-teal-100 text-teal-700">
            <Sparkles className="size-5" />
          </div>
        </aside>

        <section className="space-y-6">
          <header className="grid gap-4 rounded-[32px] border border-white/70 bg-white/75 p-5 shadow-xl shadow-teal-900/5 backdrop-blur md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                <CircleDot className="size-3 text-teal-300" />
                Internal Pulse
              </div>
              <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Team, revenue, and activity in one live operating view.
              </h1>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-rose-500 via-orange-400 to-amber-300 p-5 text-white shadow-lg shadow-rose-900/15 md:w-64">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
                Quarter health
              </p>
              <p className="mt-6 text-5xl font-black">92</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                <ArrowUpRight className="size-4" />
                6.8 pts above plan
              </p>
            </div>
          </header>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map((item) => (
              <article
                className="group rounded-[24px] border border-white/75 bg-white/80 p-5 shadow-xl shadow-teal-900/5 transition hover:-translate-y-1 hover:bg-white hover:shadow-2xl"
                key={item.label}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`grid size-12 place-items-center rounded-2xl bg-gradient-to-br ${item.tone} text-white shadow-lg`}
                  >
                    <item.icon className="size-6" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
                    {item.delta}
                  </span>
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {item.label}
                </p>
                <p className="mt-2 text-4xl font-black text-slate-950">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-slate-500">{item.note}</p>
              </article>
            ))}
          </section>

          {mounted ? (
            <section className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
              <article className="rounded-[28px] border border-white/75 bg-white/80 p-5 shadow-xl shadow-teal-900/5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-black text-slate-950">
                      Revenue trajectory
                    </h2>
                    <p className="text-sm text-slate-500">
                      Bookings and forecast, shown in thousands.
                    </p>
                  </div>
                  <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-bold text-teal-800">
                    $238K current month
                  </span>
                </div>
                <div className="h-[320px]">
                  <Line
                    data={revenueTrend}
                    options={{
                      ...commonOptions,
                      scales: {
                        x: {
                          grid: { display: false },
                          ticks: { color: chartText },
                        },
                        y: {
                          grid: { color: mutedGrid },
                          ticks: {
                            color: chartText,
                            callback: (value) => `$${value}K`,
                          },
                        },
                      },
                    }}
                  />
                </div>
              </article>

              <article className="rounded-[28px] border border-white/75 bg-slate-950 p-5 text-white shadow-xl shadow-slate-950/15">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black">Revenue mix</h2>
                    <p className="text-sm text-slate-300">
                      Mock source composition.
                    </p>
                  </div>
                  <Megaphone className="size-6 text-amber-300" />
                </div>
                <div className="mx-auto h-[285px] max-w-sm">
                  <Doughnut
                    data={revenueMix}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      cutout: '64%',
                      plugins: {
                        legend: {
                          position: 'bottom',
                          labels: {
                            color: '#f8fafc',
                            boxWidth: 10,
                            boxHeight: 10,
                            usePointStyle: true,
                          },
                        },
                      },
                    }}
                  />
                </div>
              </article>

              <article className="rounded-[28px] border border-white/75 bg-white/80 p-5 shadow-xl shadow-teal-900/5">
                <div className="mb-4">
                  <h2 className="text-2xl font-black text-slate-950">
                    Team momentum
                  </h2>
                  <p className="text-sm text-slate-500">
                    Composite score from throughput, sentiment, and delivery.
                  </p>
                </div>
                <div className="h-[300px]">
                  <Bar
                    data={teamMomentum}
                    options={{
                      ...commonOptions,
                      plugins: { legend: { display: false } },
                      scales: {
                        x: {
                          grid: { display: false },
                          ticks: { color: chartText },
                        },
                        y: {
                          beginAtZero: true,
                          max: 100,
                          grid: { color: mutedGrid },
                          ticks: { color: chartText },
                        },
                      },
                    }}
                  />
                </div>
              </article>

              <article className="rounded-[28px] border border-white/75 bg-white/80 p-5 shadow-xl shadow-teal-900/5">
                <div className="mb-4">
                  <h2 className="text-2xl font-black text-slate-950">
                    Operating health
                  </h2>
                  <p className="text-sm text-slate-500">
                    Current week compared with target benchmarks.
                  </p>
                </div>
                <div className="h-[300px]">
                  <Radar
                    data={operatingHealth}
                    options={{
                      ...commonOptions,
                      scales: {
                        r: {
                          angleLines: { color: mutedGrid },
                          grid: { color: mutedGrid },
                          pointLabels: {
                            color: chartText,
                            font: { weight: 'bold' },
                          },
                          ticks: {
                            backdropColor: 'transparent',
                            color: '#64748b',
                          },
                        },
                      },
                    }}
                  />
                </div>
              </article>
            </section>
          ) : null}

          <section className="grid gap-6 xl:grid-cols-[1fr_390px]">
            <article className="overflow-hidden rounded-[28px] border border-white/75 bg-white/80 shadow-xl shadow-teal-900/5">
              <div className="border-b border-slate-200/70 p-5">
                <h2 className="text-2xl font-black text-slate-950">
                  Team metrics
                </h2>
                <p className="text-sm text-slate-500">
                  Weekly snapshot by operating group.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-[0.16em] text-slate-500">
                    <tr>
                      {['Team', 'Health', 'Revenue', 'Activity', 'Status'].map(
                        (heading) => (
                          <th className="px-5 py-4 font-black" key={heading}>
                            {heading}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {teamRows.map(
                      ([team, health, revenue, activity, status]) => (
                        <tr className="text-sm" key={team}>
                          <td className="px-5 py-4 font-bold text-slate-950">
                            {team}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <span className="font-bold">{health}</span>
                              <span className="h-2 w-28 rounded-full bg-slate-100">
                                <span
                                  className="block h-2 rounded-full bg-teal-500"
                                  style={{ width: health }}
                                />
                              </span>
                            </div>
                          </td>
                          <td className="px-5 py-4 font-semibold text-slate-700">
                            {revenue}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {activity}
                          </td>
                          <td className="px-5 py-4">
                            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-amber-800">
                              {status}
                            </span>
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="rounded-[28px] border border-white/75 bg-white/80 p-5 shadow-xl shadow-teal-900/5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-slate-950">
                    Activity
                  </h2>
                  <p className="text-sm text-slate-500">
                    Latest internal signals.
                  </p>
                </div>
                <Clock3 className="size-6 text-rose-500" />
              </div>
              <div className="space-y-4">
                {activityFeed.map((event) => (
                  <div
                    className="flex gap-3 rounded-2xl bg-slate-50 p-4"
                    key={event.title}
                  >
                    <event.icon
                      className={`mt-0.5 size-5 shrink-0 ${event.color}`}
                    />
                    <div>
                      <p className="font-bold leading-snug text-slate-950">
                        {event.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </section>
      </div>
    </main>
  )
}
