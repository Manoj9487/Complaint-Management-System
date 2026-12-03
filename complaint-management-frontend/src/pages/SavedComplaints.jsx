import { useDispatch, useSelector } from "react-redux";
import { removeSaved } from "../features/savedSlice";

function SavedComplaints() {
  const dispatch = useDispatch();
  const saved = useSelector(state => state.saved);

  return (
    <div className="favorites-container">
      <h1 className="page-title">Saved Complaints</h1>

      {saved.length === 0 ? (
        <div className="empty-favorites">
          <h2>No Saved Complaints</h2>
          <p>Save complaints from the Complaints page to view them here.</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {saved.map(complaint => (
            <div key={complaint.id} className="favorite-card">
              <img src={complaint.image} alt={complaint.title} />
              <div className="favorite-content">
                <h2>{complaint.title}</h2>
                <p>🏢 {complaint.department}</p>
                <span className={`priority-badge ${(complaint.priority || "Medium").toLowerCase()}`}>
                  {complaint.priority || "Medium"} Priority
                </span>
                <button
                  onClick={() => dispatch(removeSaved(complaint.id))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedComplaints;
