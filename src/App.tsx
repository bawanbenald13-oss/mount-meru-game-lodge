import { useEffect, useState } from "react"
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom"

// Global components
import LoadingScreen from "./components/LoadingScreen"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import PageTransition from "./components/PageTransition"
import SmoothScroll from "./components/SmoothScroll"
import CustomCursor from "./components/CustomCursor"

// Pages
import Home from "./pages/Home"
import Lodge from "./pages/Lodge"
import Rooms from "./pages/Rooms"
import RoomDetail from "./pages/RoomDetail"
import Dining from "./pages/Dining"
import Experiences from "./pages/Experiences"
import ExperienceDetail from "./pages/ExperienceDetail"
import Gallery from "./pages/Gallery"
import Journal from "./pages/Journal"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Booking from "./pages/Booking"

function App() {
  const [loading, setLoading] = useState(true)

  /*
  ============================================================
  FORCE TOP ON EVERY FULL PAGE REFRESH
  ============================================================
  */

  useEffect(() => {
    // Tell the browser NOT to restore the previous scroll position
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }

    // Immediately force the page to the absolute top
    window.scrollTo(0, 0)

    // Some browsers restore scroll slightly after the
    // initial render, so force it again on the next frame.
    requestAnimationFrame(() => {
      window.scrollTo(0, 0)
    })

    return () => {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "auto"
      }
    }
  }, [])

  return (
    <BrowserRouter>

      {/* =====================================================
          GLOBAL EXPERIENCE
      ===================================================== */}

      <SmoothScroll />

      <CustomCursor />


      {/* =====================================================
          INITIAL LOADING EXPERIENCE
      ===================================================== */}

      {loading && (
        <LoadingScreen
          onComplete={() => setLoading(false)}
        />
      )}


      {/* =====================================================
          GLOBAL NAVIGATION
      ===================================================== */}

      {!loading && <Navbar />}


      {/* =====================================================
          PAGE TRANSITIONS
      ===================================================== */}

      <PageTransition>

        <Routes>

          {/* HOME */}

          <Route
            path="/"
            element={<Home />}
          />


          {/* LODGE */}

          <Route
            path="/lodge"
            element={<Lodge />}
          />


          {/* ROOMS */}

          <Route
            path="/rooms"
            element={<Rooms />}
          />

          <Route
            path="/rooms/:roomSlug"
            element={<RoomDetail />}
          />


          {/* DINING */}

          <Route
            path="/dining"
            element={<Dining />}
          />


          {/* EXPERIENCES */}

          <Route
            path="/experiences"
            element={<Experiences />}
          />

          <Route
            path="/experiences/:experienceSlug"
            element={<ExperienceDetail />}
          />


          {/* GALLERY */}

          <Route
            path="/gallery"
            element={<Gallery />}
          />


          {/* JOURNAL */}

          <Route
            path="/journal"
            element={<Journal />}
          />


          {/* ABOUT */}

          <Route
            path="/about"
            element={<About />}
          />


          {/* CONTACT */}

          <Route
            path="/contact"
            element={<Contact />}
          />


          {/* BOOKING */}

          <Route
            path="/book"
            element={<Booking />}
          />


          {/* FALLBACK */}

          <Route
            path="*"
            element={<Home />}
          />

        </Routes>

      </PageTransition>


      {/* =====================================================
          GLOBAL FOOTER
      ===================================================== */}

      {!loading && <Footer />}

    </BrowserRouter>
  )
}

export default App