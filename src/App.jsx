import React from "react";
import { Routes, Route, Router } from "react-router-dom";
import Home from "./components/Home";
import Mainlayouts from "./layouts/Mainlayouts";




export default function App() {
  return (
    <div>
     

      <Routes>
        <Route element={<Mainlayouts />}>
        <Route path="/" element={<Home />} />
       

        </Route>
      </Routes>
    </div>
  );
}
