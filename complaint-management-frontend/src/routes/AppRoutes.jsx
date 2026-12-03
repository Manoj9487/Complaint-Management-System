import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Complaints from "../pages/Complaints";
import ComplaintDetails from "../pages/ComplaintDetails";
import AddComplaint from "../pages/AddComplaint";
import EditComplaint from "../pages/EditComplaint";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import SavedComplaints from "../pages/SavedComplaints";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/complaints" element={<Complaints />} />
      <Route path="/complaints/:id" element={<ComplaintDetails />} />
      <Route
        path="/add-complaint"
        element={
          <ProtectedRoute>
            <AddComplaint />
          </ProtectedRoute>
        }
      />
      <Route path="/edit-complaint/:id" element={<EditComplaint />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/saved" element={<SavedComplaints />} />
    </Routes>
  );
}

export default AppRoutes;
