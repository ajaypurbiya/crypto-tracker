import React, { useEffect, useRef } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Coin from "./pages/Coin";
import ComparePage from "./pages/ComparePage";
import WatchList from "./pages/WatchList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    };

    const handleMouseDown = () => {
      cursor.style.height = "2rem";
      cursor.style.width = "2rem";
      cursor.style.display = "block";
    };

    const handleMouseUp = () => {
      cursor.style.height = "0.5rem";
      cursor.style.width = "0.5rem";
      cursor.style.display = "none";
    };

    document.body.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mousedown", handleMouseDown);
    document.body.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.body.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mousedown", handleMouseDown);
      document.body.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);
  return (
    <div className="App">
      <div className="cursor-pointer" ref={cursorRef} />
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        {/* Dynamic Router  */}
        <Route path="/coin/:id" element={<Coin />}></Route>
        <Route path="/compare" element={<ComparePage />}></Route>
        <Route path="/watchlist" element={<WatchList />}></Route>
      </Routes>
    </div>
  );
}

export default App;
