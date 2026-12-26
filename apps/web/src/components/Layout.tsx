import { NavLink, Outlet } from 'react-router';

function claseLink({ isActive }: { isActive: boolean }) {
  return `rounded px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-200'
  }`;
}

export function Layout() {
  return (
    <div className="min-h-screen bg-primary-100">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-5xl items-center gap-2 p-4 text-amber-100">
          <span className="mr-4 font-bold">Salas de escape</span>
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