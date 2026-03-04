import { Routes, Route} from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { BookingContext } from "./context/context.jsx";

import Navbar from "./components/layout/navbar.jsx";

import PrivateRoute from "./components/routes/privateroute.jsx";
import AdminRoute from "./components/routes/adminroute.jsx";

import Layout from "./components/layout/layout.jsx";

import Homepage from "./pages/homepage.jsx";
import Flights from "./pages/flights.jsx";
import FlightsResearch from "./pages/flightsresearch.jsx";
import FlightsDetails from "./pages/flightsdetails.jsx"
import Login from "./pages/login.jsx";
import MyBookings from "./pages/mybookings.jsx";
import Register from "./pages/register.jsx";

import SelectOutbound from "./pages/selectoutbound.jsx";
import SelectReturn from "./pages/selectreturn.jsx";
import Passengers from "./pages/passengers.jsx";
import Baggage from "./pages/baggage.jsx";
import Summary from "./pages/summary.jsx";
import Success from "./pages/success.jsx";

import LoginAdmin from "./pages/loginadmin.jsx"
import AdminDashboard from "./pages/admindashboard.jsx";
import AddFlight from "./pages/addflight.jsx";
import FlightsAdmin from "./pages/flightsadmin.jsx";
import BookingsAdmin from "./pages/bookingsadmin.jsx";
import ModifyFlight from "./pages/modifyflight.jsx";

function App() {
  const { bookingData, logoutUser } = useContext(BookingContext);
  const user = bookingData.user;
  const [adminToken, setAdminToken] = useState(
  localStorage.getItem("adminToken")
  );

  useEffect(() => {
    const checkToken = () => {
      setAdminToken(localStorage.getItem("adminToken"));
    };

    window.addEventListener("storage", checkToken);

    return () => window.removeEventListener("storage", checkToken);
  }, []);

  const logoutAdmin = () => {
    localStorage.removeItem("adminToken");
    setAdminToken(null);
  };

  return (
  <div className="mt-4">
    <Navbar 
      user={user}
      adminToken={adminToken}
      logoutUser={logoutUser}
      logoutAdmin={logoutAdmin}
    />

    <div style={{ height: "4px", backgroundColor: "var(--brand-accent)" }}></div>

    <Layout>
      <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/flightsresearch" element={<FlightsResearch />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/flights/:id" element={<FlightsDetails />} />
          <Route path="/mybookings" element={<PrivateRoute><MyBookings /></PrivateRoute>}/>
          <Route path="/admin/login" element={<LoginAdmin setAdminToken={setAdminToken} />} />


          <Route path="/booking/departure" element={<SelectOutbound />} /> {/* Pagina 2 */}
          <Route path="/booking/return" element={<SelectReturn />} />       {/* Pagina 3 */}
          <Route path="/booking/passengers" element={<Passengers />} />     {/* Pagina 4 */}
          <Route path="/booking/baggage" element={<Baggage />} />           {/* Pagina 5 */}
          <Route path="/booking/summary" element={<Summary />} />           {/* Pagina 6 */}
          <Route path="/booking/success" element={<Success />} />           {/* Pagina 7 */}

          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/flights/new" element={<AdminRoute><AddFlight /></AdminRoute>} />
          <Route path="/admin/flights" element={<AdminRoute><FlightsAdmin /></AdminRoute>} />
          <Route path="/admin/bookings" element={<AdminRoute><BookingsAdmin /></AdminRoute>} />
          <Route path="/admin/flights/:id" element={<AdminRoute><ModifyFlight /></AdminRoute>}/>
        </Routes>
      </Layout>
      
    </div>
  );
}

export default App;

