import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"

const navigation = [
  { label: "Lodge", path: "/lodge" },
  { label: "Rooms", path: "/rooms" },
  { label: "Dining", path: "/dining" },
  { label: "Experiences", path: "/experiences" },
  { label: "Gallery", path: "/gallery" },
  { label: "Journal", path: "/journal" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const location = useLocation()

  const isHome = location.pathname === "/"

  /* =========================================================
     CLOSE MENU WHEN ROUTE CHANGES
  ========================================================= */

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])


  /* =========================================================
     SCROLL DETECTION
     
     At the absolute top:
       → transparent
       → no blur
       → no border

     After 45px:
       → translucent glass
       → backdrop blur
       → subtle border
  ========================================================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 45)
    }

    handleScroll()

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])


  /* =========================================================
     LOCK PAGE WHILE MOBILE MENU IS OPEN
  ========================================================= */

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])


  /* =========================================================
     ACTIVE ROUTE
  ========================================================= */

  const isActive = (path: string) => {
    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    )
  }


  return (
    <>
      {/* =====================================================
          MAIN NAVBAR
      ===================================================== */}

      <motion.header
        initial={{
          opacity: 0,
          y: -24,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`
          fixed inset-x-0 top-0 z-50
          border-b
          transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${
            scrolled
              ? `
                border-white/[0.09]
                bg-[#0b0f0b]/55
                backdrop-blur-2xl
              `
              : `
                border-transparent
                bg-transparent
                backdrop-blur-0
              `
          }
        `}
      >

        <div
          className={`
            mx-auto flex max-w-[1700px]
            items-center justify-between
            px-6
            transition-all duration-700
            md:px-12
            ${
              scrolled
                ? "h-[70px]"
                : "h-[96px]"
            }
          `}
        >

          {/* =================================================
              BRAND
          ================================================= */}

          <Link
            to="/"
            className="group relative z-[70] flex flex-col"
          >

            <span
              className="
                font-display text-[17px]
                font-light uppercase
                tracking-[0.18em]
                text-white
                transition duration-500
                group-hover:text-[#f5d68a]
              "
            >
              Mount Meru
            </span>

            <span
              className="
                mt-1 text-[7px]
                uppercase tracking-[0.48em]
                text-[#d6bb85]
              "
            >
              Game Lodge · Tanzania
            </span>

          </Link>


          {/* =================================================
              DESKTOP NAVIGATION
          ================================================= */}

          <nav className="hidden items-center gap-7 lg:flex">

            {navigation.map((item) => {
              const active = isActive(item.path)

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="
                    group relative
                    py-3
                    text-[8px]
                    uppercase
                    tracking-[0.3em]
                    text-white/60
                    transition duration-500
                    hover:text-white
                  "
                >

                  {item.label}

                  {/* Active / hover line */}

                  <span
                    className={`
                      absolute
                      bottom-0
                      left-0
                      h-px
                      bg-[#c5a46d]
                      transition-all
                      duration-500
                      ${
                        active
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }
                    `}
                  />

                </Link>
              )
            })}

          </nav>


          {/* =================================================
              RIGHT CONTROLS
          ================================================= */}

          <div className="flex items-center gap-3">

            {/* BOOKING CTA */}

            <Link
              to="/book"
              className="
                group hidden
                items-center gap-3
                border border-[#c5a46d]/60
                px-5 py-3
                text-[8px]
                uppercase
                tracking-[0.3em]
                text-[#d6bb85]
                transition duration-500
                hover:border-[#c5a46d]
                hover:bg-[#c5a46d]
                hover:text-[#10150f]
                md:flex
              "
            >

              Book your stay

              <ArrowUpRight
                size={13}
                strokeWidth={1.2}
                className="
                  transition-transform
                  duration-500
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />

            </Link>


            {/* MENU BUTTON */}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
              className="
                relative z-[70]
                flex h-11 w-11
                items-center justify-center
                border border-white/20
                bg-black/[0.02]
                text-white
                transition duration-500
                hover:border-[#c5a46d]
                hover:text-[#d6bb85]
              "
            >

              <Menu
                size={18}
                strokeWidth={1}
              />

            </button>

          </div>

        </div>

      </motion.header>


      {/* =====================================================
          FULLSCREEN MENU
      ===================================================== */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              fixed inset-0
              z-[60]
              overflow-y-auto
              bg-[#0b0f0b]
            "
          >

            {/* =================================================
                ATMOSPHERIC GLOW
            ================================================= */}

            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                h-[700px]
                w-[700px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-[#c5a46d]/[0.025]
                blur-[120px]
              "
            />


            {/* =================================================
                MENU HEADER
            ================================================= */}

            <div
              className="
                relative z-10
                flex h-24
                items-center
                justify-between
                px-6
                md:px-12
              "
            >

              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="flex flex-col"
              >

                <span
                  className="
                    font-display
                    text-[17px]
                    font-light
                    uppercase
                    tracking-[0.18em]
                    text-white
                  "
                >
                  Mount Meru
                </span>

                <span
                  className="
                    mt-1
                    text-[7px]
                    uppercase
                    tracking-[0.48em]
                    text-[#d6bb85]
                  "
                >
                  Game Lodge · Tanzania
                </span>

              </Link>


              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation"
                className="
                  flex h-11 w-11
                  items-center
                  justify-center
                  border border-white/20
                  text-white
                  transition duration-500
                  hover:border-[#c5a46d]
                  hover:text-[#d6bb85]
                "
              >

                <X
                  size={18}
                  strokeWidth={1}
                />

              </button>

            </div>


            {/* =================================================
                MENU CONTENT
            ================================================= */}

            <div
              className="
                relative z-10
                mx-auto flex
                min-h-[calc(100vh-6rem)]
                max-w-[1500px]
                flex-col
                justify-between
                px-6
                pb-10
                pt-12
                md:px-12
                md:pt-14
              "
            >

              <div>

                {/* MENU EYEBROW */}

                <div className="flex items-center gap-5">

                  <span
                    className="
                      h-px w-10
                      bg-[#c5a46d]
                    "
                  />

                  <p
                    className="
                      text-[8px]
                      uppercase
                      tracking-[0.5em]
                      text-[#c5a46d]
                    "
                  >
                    Explore Mount Meru
                  </p>

                </div>


                {/* NAVIGATION */}

                <nav className="mt-8">

                  {navigation.map((item, index) => (

                    <motion.div
                      key={item.path}
                      initial={{
                        opacity: 0,
                        x: -35,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration: 0.7,
                        delay: index * 0.055,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >

                      <Link
                        to={item.path}
                        onClick={() => setMenuOpen(false)}
                        className="
                          group flex
                          items-center
                          justify-between
                          border-b
                          border-white/10
                          py-4
                          md:py-5
                        "
                      >

                        <div
                          className="
                            flex
                            items-baseline
                            gap-5
                            md:gap-8
                          "
                        >

                          <span
                            className="
                              text-[8px]
                              tracking-[0.3em]
                              text-[#c5a46d]
                            "
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span
                            className={`
                              font-display
                              text-4xl
                              font-light
                              transition
                              duration-500
                              group-hover:translate-x-3
                              md:text-6xl
                              ${
                                isActive(item.path)
                                  ? "text-white"
                                  : "text-white/60 group-hover:text-white"
                              }
                            `}
                          >
                            {item.label}
                          </span>

                        </div>


                        <ArrowUpRight
                          size={20}
                          strokeWidth={1}
                          className="
                            text-white/20
                            transition duration-500
                            group-hover:translate-x-1
                            group-hover:-translate-y-1
                            group-hover:text-[#c5a46d]
                          "
                        />

                      </Link>

                    </motion.div>

                  ))}

                </nav>

              </div>


              {/* =================================================
                  MENU FOOTER
              ================================================= */}

              <div
                className="
                  mt-12
                  grid
                  gap-6
                  border-t
                  border-white/10
                  pt-7
                  md:grid-cols-3
                "
              >

                {/* LOCATION */}

                <div>

                  <p
                    className="
                      text-[8px]
                      uppercase
                      tracking-[0.4em]
                      text-white/25
                    "
                  >
                    Location
                  </p>

                  <p
                    className="
                      mt-3
                      text-xs
                      leading-5
                      text-white/55
                    "
                  >
                    Usa River
                    <br />
                    Northern Tanzania
                  </p>

                </div>


                {/* ESTATE */}

                <div>

                  <p
                    className="
                      text-[8px]
                      uppercase
                      tracking-[0.4em]
                      text-white/25
                    "
                  >
                    The estate
                  </p>

                  <p
                    className="
                      mt-3
                      text-xs
                      leading-5
                      text-white/55
                    "
                  >
                    Gardens · Wildlife · Heritage
                  </p>

                </div>


                {/* BOOKING */}

                <Link
                  to="/book"
                  onClick={() => setMenuOpen(false)}
                  className="
                    group flex
                    items-center
                    justify-between
                    border border-[#c5a46d]
                    px-6 py-4
                    text-[8px]
                    uppercase
                    tracking-[0.35em]
                    text-[#d6bb85]
                    transition duration-500
                    hover:bg-[#c5a46d]
                    hover:text-[#10150f]
                  "
                >

                  Plan your stay

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                    className="
                      transition-transform
                      duration-500
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  />

                </Link>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  )
}