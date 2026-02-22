import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Book from "./pages/Book";
import Queue from "./pages/Queue";
import Doctor from "./pages/Doctor";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/book" element={<Book />} />
        <Route path="/queue" element={<Queue />} />
        <Route path="/doctor" element={<Doctor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
