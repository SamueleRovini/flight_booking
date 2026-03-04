import { Link } from "react-router-dom";

function Navbar({ user, adminToken, logoutUser, logoutAdmin }) {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">

        {/* BRAND */}
        <Link className="navbar-brand" to="/">
          FlightBooking
        </Link>

        {/* TOGGLER MOBILE */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          {/* MENU SINISTRA */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link" to="/flightsresearch">
                Cerca voli
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/flights">
                Prenota
              </Link>
            </li>

            {!adminToken && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin/login">
                  Area Admin
                </Link>
              </li>
            )}

          </ul>

          {/* PARTE DESTRA */}
          <div className="d-flex">

            {!user && (
              <>
                <Link to="/login" className="btn btn-outline-primary me-2">
                  Login
                </Link>

                <Link to="/register" className="btn btn-primary">
                  Registrati
                </Link>
              </>
            )}

            {user && (
              <>
                <Link to="/mybookings" className="btn btn-outline-primary me-2">
                  Le Mie Prenotazioni
                </Link>

                <span className="navbar-text me-3">
                  👤 {user.username}
                </span>

                <button
                  className="btn btn-danger"
                  onClick={logoutUser}
                >
                  Logout
                </button>
              </>
            )}

            {adminToken && (
            <>
                <Link
                to="/admin/dashboard"
                className="btn btn-warning me-2"
                >
                Dashboard
                </Link>

                <button
                className="btn btn-outline-danger"
                onClick={logoutAdmin}
                >
                Logout Admin
                </button>
            </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;



