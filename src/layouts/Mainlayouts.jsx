import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";


export default function Mainlayouts() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow container mx-auto">
        <Outlet />
      </main>
      
    </div>
  );
}