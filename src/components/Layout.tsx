import { Link, NavLink, Outlet } from 'react-router'

export default function Layout() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition ${isActive ? 'text-emerald-400' : 'text-zinc-400 hover:text-zinc-100'}`

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400 text-sm font-bold text-zinc-950">
              D
            </span>
            <span>DevJobs SL</span>
          </Link>

          <nav className="flex items-center gap-6">
            <NavLink to="/" end className={linkClass}>
              Jobs
            </NavLink>
            <NavLink to="/saved" className={linkClass}>
              Saved
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}