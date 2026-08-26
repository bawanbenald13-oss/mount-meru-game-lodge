import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"
import { Link } from "react-router-dom"

const exploreLinks = [
  { label: "The Lodge", path: "/lodge" },
  { label: "Our Rooms", path: "/rooms" },
  { label: "Dining", path: "/dining" },
  { label: "Experiences", path: "/experiences" },
]

const discoverLinks = [
  { label: "Gallery", path: "/gallery" },
  { label: "Journal", path: "/journal" },
  { label: "Our Story", path: "/about" },
  { label: "Contact", path: "/contact" },
]

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#080b08] text-[#f3efe6]">

      {/* =====================================================
          01 — BRAND / NAVIGATION
      ===================================================== */}

      <section className="border-t border-white/10 px-6 py-24 md:px-16 md:py-32">

        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-20 md:grid-cols-[1.5fr_0.5fr_0.5fr_0.8fr]">

            {/* =================================================
                BRAND
            ================================================= */}

            <div>

              <Link
                to="/"
                className="group inline-flex flex-col"
              >

                <span
                  className="
                    font-display
                    text-4xl
                    font-light
                    uppercase
                    tracking-[0.12em]
                    transition
                    duration-500
                    group-hover:text-[#d6bb85]
                    md:text-5xl
                  "
                >
                  Mount Meru
                </span>

                <span
                  className="
                    mt-3
                    text-[7px]
                    uppercase
                    tracking-[0.55em]
                    text-[#c5a46d]
                  "
                >
                  Game Lodge · Tanzania
                </span>

              </Link>


              <p
                className="
                  mt-9
                  max-w-sm
                  text-xs
                  leading-7
                  text-white/35
                "
              >
                A historic garden estate beneath Mount Meru,
                where the rhythm of nature meets the quiet
                art of hospitality.
              </p>


              {/* SOCIAL */}

              <a
                href="#"
                aria-label="Instagram"
                className="
                  group
                  mt-9
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  border
                  border-white/15
                  transition
                  duration-500
                  hover:border-[#c5a46d]
                "
              >
                <span
                  className="
                    text-[8px]
                    uppercase
                    tracking-[0.2em]
                    text-white/40
                    transition
                    duration-500
                    group-hover:text-[#d6bb85]
                  "
                >
                  IG
                </span>
              </a>

            </div>


            {/* =================================================
                EXPLORE
            ================================================= */}

            <div>

              <p
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.45em]
                  text-[#c5a46d]
                "
              >
                Explore
              </p>

              <nav className="mt-8 flex flex-col gap-5">

                {exploreLinks.map((link) => (

                  <Link
                    key={link.path}
                    to={link.path}
                    className="
                      group
                      flex
                      w-fit
                      items-center
                      gap-2
                      text-xs
                      text-white/45
                      transition
                      duration-500
                      hover:text-white
                    "
                  >

                    {link.label}

                    <ArrowUpRight
                      size={10}
                      strokeWidth={1}
                      className="
                        opacity-0
                        transition
                        duration-500
                        group-hover:translate-x-0.5
                        group-hover:-translate-y-0.5
                        group-hover:opacity-100
                      "
                    />

                  </Link>

                ))}

              </nav>

            </div>


            {/* =================================================
                DISCOVER
            ================================================= */}

            <div>

              <p
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.45em]
                  text-[#c5a46d]
                "
              >
                Discover
              </p>

              <nav className="mt-8 flex flex-col gap-5">

                {discoverLinks.map((link) => (

                  <Link
                    key={link.path}
                    to={link.path}
                    className="
                      group
                      flex
                      w-fit
                      items-center
                      gap-2
                      text-xs
                      text-white/45
                      transition
                      duration-500
                      hover:text-white
                    "
                  >

                    {link.label}

                    <ArrowUpRight
                      size={10}
                      strokeWidth={1}
                      className="
                        opacity-0
                        transition
                        duration-500
                        group-hover:translate-x-0.5
                        group-hover:-translate-y-0.5
                        group-hover:opacity-100
                      "
                    />

                  </Link>

                ))}

              </nav>

            </div>


            {/* =================================================
                CONTACT
            ================================================= */}

            <div>

              <p
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.45em]
                  text-[#c5a46d]
                "
              >
                Reach us
              </p>


              <div className="mt-8 space-y-6">

                {/* LOCATION */}

                <div className="flex gap-4">

                  <MapPin
                    size={13}
                    strokeWidth={1}
                    className="
                      mt-0.5
                      shrink-0
                      text-[#c5a46d]
                    "
                  />

                  <p
                    className="
                      text-xs
                      leading-5
                      text-white/40
                    "
                  >
                    Usa River
                    <br />
                    Northern Tanzania
                  </p>

                </div>


                {/* PHONE */}

                <div className="flex gap-4">

                  <Phone
                    size={13}
                    strokeWidth={1}
                    className="
                      mt-0.5
                      shrink-0
                      text-[#c5a46d]
                    "
                  />

                  <Link
                    to="/contact"
                    className="
                      text-xs
                      text-white/40
                      transition
                      duration-500
                      hover:text-white
                    "
                  >
                    Reservations
                  </Link>

                </div>


                {/* EMAIL */}

                <div className="flex gap-4">

                  <Mail
                    size={13}
                    strokeWidth={1}
                    className="
                      mt-0.5
                      shrink-0
                      text-[#c5a46d]
                    "
                  />

                  <Link
                    to="/contact"
                    className="
                      text-xs
                      text-white/40
                      transition
                      duration-500
                      hover:text-white
                    "
                  >
                    Enquiries
                  </Link>

                </div>

              </div>

            </div>

          </div>


          {/* =================================================
              CONTACT STRIP
          ================================================= */}

          <div
            className="
              mt-24
              grid
              border-y
              border-white/10
              md:grid-cols-3
            "
          >

            {/* SETTING */}

            <div
              className="
                border-b
                border-white/10
                py-8
                md:border-b-0
                md:border-r
                md:pr-10
              "
            >

              <p
                className="
                  text-[7px]
                  uppercase
                  tracking-[0.4em]
                  text-white/20
                "
              >
                The setting
              </p>

              <p
                className="
                  mt-3
                  font-display
                  text-xl
                  font-light
                  text-white/60
                "
              >
                Beneath Mount Meru
              </p>

            </div>


            {/* EXPERIENCE */}

            <div
              className="
                border-b
                border-white/10
                py-8
                md:border-b-0
                md:border-r
                md:px-10
              "
            >

              <p
                className="
                  text-[7px]
                  uppercase
                  tracking-[0.4em]
                  text-white/20
                "
              >
                The experience
              </p>

              <p
                className="
                  mt-3
                  font-display
                  text-xl
                  font-light
                  text-white/60
                "
              >
                Garden · Wildlife · Heritage
              </p>

            </div>


            {/* JOURNEY */}

            <div className="py-8 md:pl-10">

              <p
                className="
                  text-[7px]
                  uppercase
                  tracking-[0.4em]
                  text-white/20
                "
              >
                The journey
              </p>

              <p
                className="
                  mt-3
                  font-display
                  text-xl
                  font-light
                  text-white/60
                "
              >
                Northern Tanzania
              </p>

            </div>

          </div>


          {/* =================================================
              LEGAL / BOTTOM BAR
          ================================================= */}

          <div
            className="
              flex
              flex-col
              justify-between
              gap-6
              pt-10
              md:flex-row
              md:items-center
            "
          >

            {/* COPYRIGHT */}

            <p
              className="
                text-[7px]
                uppercase
                tracking-[0.4em]
                text-white/20
              "
            >
              © {new Date().getFullYear()} Mount Meru Game Lodge
            </p>


            {/* LINKS */}

            <div className="flex gap-7">

              <Link
                to="/contact"
                className="
                  text-[7px]
                  uppercase
                  tracking-[0.35em]
                  text-white/20
                  transition
                  duration-500
                  hover:text-white/50
                "
              >
                Privacy
              </Link>

              <Link
                to="/contact"
                className="
                  text-[7px]
                  uppercase
                  tracking-[0.35em]
                  text-white/20
                  transition
                  duration-500
                  hover:text-white/50
                "
              >
                Terms
              </Link>

            </div>


            {/* SIGNATURE */}

            <p
              className="
                text-[7px]
                uppercase
                tracking-[0.35em]
                text-white/15
              "
            >
              A place worth remembering
            </p>

          </div>

        </div>

      </section>

    </footer>
  )
}