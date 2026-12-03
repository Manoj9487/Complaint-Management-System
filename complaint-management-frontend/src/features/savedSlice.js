import { createSlice } from "@reduxjs/toolkit";

const savedSlice = createSlice({
  name: "saved",
  initialState: JSON.parse(localStorage.getItem("savedComplaints")) || [],
  reducers: {
    saveComplaint: (state, action) => {
      const exists = state.find(
        complaint => complaint.id === action.payload.id
      );
      if (!exists) {
        state.push(action.payload);
        localStorage.setItem("savedComplaints", JSON.stringify(state));
        alert("Complaint saved successfully");
      }
    },
    removeSaved: (state, action) => {
      const updated = state.filter(
        complaint => complaint.id !== action.payload
      );
      localStorage.setItem("savedComplaints", JSON.stringify(updated));
      return updated;
    }
  }
});

export const { saveComplaint, removeSaved } = savedSlice.actions;
export default savedSlice.reducer;