import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ComplaintCard from "../components/ComplaintCard";

const priorityRank = { Low: 1, Medium: 2, High: 3 };

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priority, setPriority] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    getComplaints();
  }, []);

  async function getComplaints() {
    try {
      const response = await api.get("/complaints");
      setComplaints(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteComplaint(id) {
    await api.delete(`/complaints/${id}`);
    setComplaints(
      complaints.filter(complaint => complaint.id !== id)
    );
  }

  const filteredComplaints = complaints.filter(complaint => {
    const searchMatch = complaint.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const categoryMatch =
      category === "All" || complaint.category === category;
    const priorityMatch =
      priority === "All" || complaint.priority === priority;
    return searchMatch && categoryMatch && priorityMatch;
  });

  let finalComplaints = [...filteredComplaints];

  if (sort === "high") {
    finalComplaints.sort((a, b) => (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0));
  }
  if (sort === "low") {
    finalComplaints.sort((a, b) => (priorityRank[a.priority] || 0) - (priorityRank[b.priority] || 0));
  }

  return (
    <>
      <h1>Popular Complaints</h1>

      <Link className="add-btn" to="/add-complaint">
        Add Complaint
      </Link>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Complaint"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Technical</option>
          <option>Billing</option>
          <option>Product</option>
          <option>Service</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort Priority</option>
          <option value="high">High To Low</option>
          <option value="low">Low To High</option>
        </select>
      </div>

      <div className="destinations">
        {finalComplaints.map(complaint => (
          <ComplaintCard
            key={complaint.id}
            complaint={complaint}
            onDelete={deleteComplaint}
          />
        ))}
      </div>
    </>
  );
}

export default Complaints;
