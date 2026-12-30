import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { to: "/", label: "Dashboard", icon: "🏠" },
  { to: "/pacientes", label: "Pacientes", icon: "👤" },
  { to: "/doencas", label: "Doenças (CID-10)", icon: "🩺" },
  { to: "/remedios", label: "Remédios", icon: "💊" },
  { to: "/prescricoes", label: "Prescrições", icon: "📋" },
];

export function Nav() {
  const location = useLocation();

  return (
    <nav className="nav">
      <div className="nav-brand">
        <span>🏥</span>
        <strong>Sistema Hospitalar</strong>
      </div>
      <ul>
        {NAV_LINKS.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className={location.pathname === item.to ? "active" : ""}
            >
              {item.icon} {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
