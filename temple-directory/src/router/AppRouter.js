import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import TempleList from "../pages/TempleList";
import TempleDetail from "../pages/TempleDetail";
import Gallery from "../pages/Gallery";
import PlanVisit from "../pages/PlanVisit";
import FAQ from "../pages/FAQ";
import About from "../pages/About";
import MapView from "../pages/MapView";

function AppRouter() {

  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/temples" element={<TempleList />} />

      <Route path="/temple/:id" element={<TempleDetail />} />

      <Route path="/gallery" element={<Gallery />} />

      <Route path="/gallery/:id" element={<Gallery />} />

      <Route path="/plan" element={<PlanVisit />} />

      <Route path="/faq" element={<FAQ />} />

      <Route path="/about" element={<About />} />

      <Route path="/map/:id" element={<MapView />} />

    </Routes>

  );

}

export default AppRouter;