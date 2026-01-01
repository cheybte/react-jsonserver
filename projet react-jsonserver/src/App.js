import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import UsersList from "./components/UsersList";
import AddUser from "./components/AddUser";
import About from "./components/About";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<UsersList />} />
        <Route path="/add" element={<AddUser />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
