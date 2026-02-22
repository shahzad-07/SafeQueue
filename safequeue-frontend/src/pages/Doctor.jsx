import api from "../services/api";

export default function Doctor() {
  const complete = async () => {
    await api.post("/appointments/complete/1");
  };

  return (
    <>
      <h2>Doctor Dashboard</h2>
      <button onClick={complete}>Complete Consultation</button>
    </>
  );
}
