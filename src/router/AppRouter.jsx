import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Stats from "../pages/Stats";
import Favorites from "../pages/Favorites";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </BrowserRouter>
  );
}