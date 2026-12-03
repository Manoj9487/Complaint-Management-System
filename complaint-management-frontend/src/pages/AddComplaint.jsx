import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function AddComplaint() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    department: "",
    image: "",
    description: "",
    priority: "Medium"
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await api.post("/complaints", formData);
    navigate("/complaints");
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          onChange={handleChange}
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          onChange={handleChange}
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
        />
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <button className="submit-btn">Add Complaint</button>
      </form>
    </div>
  );
}

export default AddComplaint;
