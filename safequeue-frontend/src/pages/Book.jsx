import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Book() {
  const [doctor, setDoctor] = useState("");
  const nav = useNavigate();

  const book = async () => {
    await api.post("/appointments/book", {
      doctorName: doctor,
      appointmentDate: new Date(),
    });
    nav("/queue");
  };

  return (
    <>
      <h2>Book Appointment</h2>
      <input
        placeholder="Doctor Name"
        onChange={(e) => setDoctor(e.target.value)}
      />
      <button onClick={book}>Book</button>
    </>
  );
}
