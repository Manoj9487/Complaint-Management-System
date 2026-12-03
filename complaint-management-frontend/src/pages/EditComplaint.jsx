import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditComplaint() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    department: "",
    image: "",
    description: ""
  });

  useEffect(() => {
    getComplaint();
  }, []);

  async function getComplaint() {
    const response = await api.get(`/complaints/${id}`);
    setFormData(response.data);
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await api.put(`/complaints/${id}`, formData);
    navigate("/complaints");
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="department"
          value={formData.department}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
        />
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
        <button className="submit-btn">Update Complaint</button>
      </form>
    </div>
  );
}

export default EditComplaint;
