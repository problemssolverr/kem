import { Routes, Route } from "react-router-dom";
import Dashboard from "./component/Dashboard";
// import Signup from "./auth/Signup";
// import Signin from "./auth/Signin";
// import BookForm from "./pages/BookForm";
// import SermonForm from "./component/SermonForm";
import VerseDashboard from "./component/VerseDashboard";
// import MissionReportForm from "./pages/MissionReportForm";
import NewsletterDashboard from "./component/NewsletterDashboard";
import ProtectedRoute from "./component/ProtectedRoute";
import Login from "./component/Login";
import PrayerRequestsDashboard from "./component/PrayerRequestsDashboard";
import EventForm from "./component/EventForm";
import TestimoniesForm from "./component/TestimoniesForm";
import ResourceForm from "./component/ResourceForm";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      {/* {/* <Route path="/signin" element={<Signin />} /> */}
      <Route path="/login" element={<Login />} />

      {/* Protected Dashboard Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route
          index
          element={
            <div className="text-center text-gray-600 p-6">
              Welcome to Admin Dashboard 🎉
            </div>
          }
        />
        {/* <Route path="books" element={<BookForm />} /> */}
        <Route path="resources" element={<ResourceForm />} />
        <Route path="verses" element={<VerseDashboard />} />
        <Route path="events" element={<EventForm />} />
        <Route path="newsletter" element={<NewsletterDashboard />} />
        <Route path="testimony" element={<TestimoniesForm />} />
        <Route path="prayer-request" element={<PrayerRequestsDashboard />} />
      </Route>
    </Routes>
  );
}

export default App;
