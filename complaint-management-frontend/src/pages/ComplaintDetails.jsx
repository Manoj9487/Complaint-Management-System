import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    getComplaint();
  }, []);

  async function getComplaint() {
    try {
      const response = await api.get(`/complaints/${id}`);
      setComplaint(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!complaint) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">
      <img src={complaint.image} alt={complaint.title} />
      <h1>{complaint.title}</h1>
      <p>{complaint.description}</p>

      <h3>Department</h3>
      <p>{complaint.department}</p>

      <h3>Category</h3>
      <p>{complaint.category}</p>

      <h3>Date Filed</h3>
      <p>{complaint.dateFiled}</p>

      <h3>Resolution Time</h3>
      <p>{complaint.resolutionTime}</p>

      <h3>Contact</h3>
      <p>{complaint.contact}</p>

      <h3>Status</h3>
      <p>{complaint.status}</p>

      <h3>Assigned To</h3>
      <p>{complaint.assignedTo}</p>

      <h3>Priority</h3>
      <span className={`priority-badge ${(complaint.priority || "Medium").toLowerCase()}`}>
        {complaint.priority || "Medium"}
      </span>

      <h3>Complaint Type</h3>
      <p>{complaint.complaintType}</p>

      <h3>Actions Taken</h3>
      <ul>
        {(complaint.actionsTaken || []).map((action, index) => (
          <li key={index}>{action}</li>
        ))}
      </ul>
    </div>
  );
}

export default ComplaintDetails;
