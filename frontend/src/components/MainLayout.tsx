import { NavLink, Outlet, useLocation } from "react-router-dom";
import "../App.css";

function MainLayout() {
  const location = useLocation();

  const pageTitles: Record<string, string> = {
    "/": "Security Dashboard",
    "/transactions": "Transactions",
    "/alerts": "Fraud Alerts",
    "/network": "Network Analysis",
    "/investigations": "Investigations",
    "/simulator": "Transaction Simulator",
    "/ml-evaluation": "ML Model Evaluation",
  };

  const currentTitle = pageTitles[location.pathname] || "UPI Sentinel AI";

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">🛡 UPI Sentinel</h2>

        <nav>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/transactions">Transactions</NavLink>
          <NavLink to="/alerts">Fraud Alerts</NavLink>
          <NavLink to="/network">Network Analysis</NavLink>
          <NavLink to="/investigations">Investigations</NavLink>
          <NavLink to="/simulator">Transaction Simulator</NavLink>
          <NavLink to="/ml-evaluation">ML Model Evaluation</NavLink>
        </nav>

        <div className="sidebar-bottom">
          <p>UPI Sentinel AI</p>
          <small>Fraud Detection System</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{currentTitle}</h1>
            <p>Monitor and analyze suspicious UPI transactions</p>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            System Online
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
