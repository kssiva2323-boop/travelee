import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";

import Packages from "./pages/Packages";
import Domestic from "./pages/Domestic";
import International from "./pages/International";
import Adventure from "./pages/Adventure";

import Bookings from "./pages/Bookings";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/destinations" element={<Destinations />} />

          <Route
            path="/destinations/:id"
            element={<DestinationDetails />}
          />

          {/* Nested Routing */}
          <Route path="/packages" element={<Packages />}>
            <Route path="domestic" element={<Domestic />} />
            <Route path="international" element={<International />} />
            <Route path="adventure" element={<Adventure />} />
          </Route>

          <Route path="/bookings" element={<Bookings />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;