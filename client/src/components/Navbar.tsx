import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth, setToken } from '../stores/auth'

function NavButton({ to, children }: { to: string; children: React.ReactNode }) {
  const { pathname } = useLocation()
  const active = pathname === to
  return (
    <Link to={to} className={active ? 'btn btn-primary' : 'btn'}>
      {children}
    </Link>
  )
}

function NavTab({ to, children }: { to: string; children: React.ReactNode }) {
  const { pathname } = useLocation()
  const active = pathname === to
  const base = 'px-2 py-1 rounded-md text-sm'
  const activeCls = 'bg-neutral-100 font-medium'
  const idleCls = 'text-neutral-700 hover:bg-neutral-100'
  return (
    <Link to={to} className={`${base} ${active ? activeCls : idleCls}`}>
      {children}
    </Link>
  )
}

export default function Navbar() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  return (
    <nav className="border-b border-neutral-200 bg-white/70 backdrop-blur">
      <div className="container flex items-center gap-4 py-3">
        <div className="font-semibold">Give.Do</div>
        <div className="flex items-center gap-2">
          {isAuthenticated && (
            <>
              <NavTab to="/dashboard">Dashboard</NavTab>
              <NavTab to="/expenses">Expenses</NavTab>
              <NavTab to="/categories">Categories</NavTab>
            </>
          )}
        </div>
        <div className="ml-auto flex items-center gap-2">
          {isAuthenticated ? (
            <button className="btn" onClick={() => { setToken(null); navigate('/login', { replace: true }) }}>Logout</button>
          ) : (
            <>
              <NavButton to="/login">Login</NavButton>
              <NavButton to="/register">Register</NavButton>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
