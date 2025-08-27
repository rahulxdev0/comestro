import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import FoundationDay from "./FoundationDay";
import Memories from "./Memories";
import { useEffect } from "react";

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<FoundationDay />} />
          <Route path="/memories" element={<Memories />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
