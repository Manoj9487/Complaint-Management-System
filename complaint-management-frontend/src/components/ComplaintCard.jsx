import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import {saveComplaint } from "../features/savedSlice";

function ComplaintCard({ complaint, onDelete }) {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img src={complaint.image} alt={complaint.title} />
      <h3>{complaint.title}</h3>
      <p>{complaint.department}</p>
      <p>{complaint.category}</p>
      <span className={`priority-badge ${(complaint.priority || "Medium").toLowerCase()}`}>
        {complaint.priority || "Medium"} Priority
      </span>

      <div className="card-actions">
        <Link className="view-btn" to={`/complaints/${complaint.id}`}>
          View
        </Link>
        <Link className="edit-btn" to={`/edit-complaint/${complaint.id}`}>
          Edit
        </Link>
        <button className="delete-btn" onClick={() => onDelete(complaint.id)}>
          Delete
        </button>
      </div>

      <button
        className="favorite-btn"
        onClick={() => dispatch(saveComplaint(complaint))}
      >
        🔖 Save Complaint
      </button>
    </div>
  );
}

export default ComplaintCard;
