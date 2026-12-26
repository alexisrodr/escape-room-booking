import { NavLink, Outlet } from 'react-router';

function claseLink({ isActive }: { isActive: boolean }) {
  return `rounded px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
    isActive
      ? 'bg-brand text-surface'
      : 'text-slate-300 hover:bg-primary-500 hover:text-white'
  }`;
}

export function Layout() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-primary-500 bg-primary-900">
        <nav className="mx-auto flex max-w-5xl items-center gap-2 p-4">
          <span className="mr-4 text-lg font-bold text-brand">
            Salas de escape
          </span>
          <NavLink to="/salas" className={claseLink}>
            Salas
          </NavLink>
          <NavLink to="/mis-reservas" className={claseLink}>
            Mis reservas
          </NavLink>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
