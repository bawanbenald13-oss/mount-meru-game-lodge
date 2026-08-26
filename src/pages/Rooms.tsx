import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { useRef } from "react"

const EASE = [0.16, 1, 0.3, 1] as const
const REVEAL_EASE = [0.76, 0, 0.24, 1] as const

const rooms = [
  {
    slug: "double-deluxe",
    name: "Double Deluxe",
    category: "The Residence",
    description:
      "A peaceful retreat surrounded by the gardens of Mount Meru Game Lodge.",
    image: "/images/rooms/double-deluxe.jpg",
    details: "2 Guests · King Bed",
  },
  {
    slug: "double-deluxe-extra",
    name: "Double Deluxe Extra",
    category: "The Residence",
    description:
      "More space, more privacy and a deeper connection with the surrounding estate.",
    image: "/images/rooms/double-deluxe-extra.jpg",
    details: "2 Guests · King Bed",
  },
  {
    slug: "twin-deluxe",
    name: "Twin Deluxe",
    category: "The Residence",
    description:
      "An elegant garden-facing room designed for slow mornings and quiet evenings.",
    image: "/images/rooms/twin-deluxe.jpg",
    details: "2 Guests · Twin Beds",
  },
]

const reveal = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: EASE,
    },
  },
}

export default function Rooms() {
  const heroRef = useRef<HTMLElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const heroImageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "15%"]
  )

  const heroScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.08]
  )

  return (
    <main className="overflow-hidden bg-[#10150f] text-[#f3efe6]">

      {/* =====================================================
          01 — ARRIVAL
      ===================================================== */}

      <section
        ref={heroRef}
        className="relative h-screen min-h-[760px] overflow-hidden"
      >

        <motion.div
          style={{
            y: heroImageY,
            scale: heroScale,
          }}
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2.2,
            ease: EASE,
          }}
          className="absolute inset-[-8%]"
        >
          <img
            src="/images/rooms/rooms-hero.jpg"
            alt="Rooms at Mount Meru Game Lodge"
            className="h-full w-full object-cover"
          />
        </motion.div>


        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-[#10150f]" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />


        {/* Coordinates */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.8,
          }}
          className="absolute left-6 top-32 z-10 md:left-12"
        >
          <p className="text-[8px] uppercase tracking-[0.45em] text-white/55">
            Mount Meru
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/30">
            The Residences
          </p>
        </motion.div>


        {/* Hero title */}

        <div className="absolute inset-0 z-10 flex items-center justify-center px-6">

          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.3,
              delay: 0.35,
              ease: EASE,
            }}
            className="text-center"
          >

            <p className="mb-7 text-[8px] uppercase tracking-[0.6em] text-[#d6bb85]">
              Accommodation
            </p>

            <h1 className="font-display text-[18vw] font-light leading-[0.72] tracking-[-0.06em] md:text-[12rem]">
              The
              <br />
              Residences
            </h1>

            <p className="mx-auto mt-9 max-w-lg font-display text-xl font-light italic text-white/55 md:text-3xl">
              spaces designed for stillness.
            </p>

          </motion.div>

        </div>


        {/* Bottom information */}

        <div className="absolute bottom-8 left-6 right-6 z-10 md:left-12 md:right-12">

          <div className="flex items-end justify-between">

            <div>
              <p className="text-[8px] uppercase tracking-[0.45em] text-white/45">
                Usa River
              </p>

              <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/30">
                Northern Tanzania
              </p>
            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.4em] text-white/30 md:block">
              01 / 05
            </p>

          </div>

        </div>


        {/* Scroll cue */}

        <motion.div
          animate={{
            y: [0, 7, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
        >
          <ArrowDown
            size={15}
            strokeWidth={1}
            className="text-[#c5a46d]"
          />
        </motion.div>

      </section>


      {/* =====================================================
          02 — PHILOSOPHY
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-36 md:px-16 md:py-52">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-20 md:grid-cols-[0.45fr_1.55fr]">

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.35,
                }}
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  02 / The Philosophy
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[200px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  Rooms within a living estate
                </p>

              </motion.div>


              <motion.div
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
                transition={{
                  duration: 1.1,
                  ease: EASE,
                }}
              >

                <h2 className="font-display text-6xl font-light leading-[0.83] tracking-[-0.045em] md:text-[9rem]">

                  Wake beneath

                  <br />

                  <span className="italic text-[#777a6c]">
                    Mount Meru.
                  </span>

                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55 md:ml-[12%]">
                  Each room is part of the estate rather than
                  simply somewhere to sleep. Step outside and
                  the gardens, sounds and changing light become
                  part of your stay.
                </p>

              </motion.div>

            </div>


            {/* Philosophy statement */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.97,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 1.3,
                ease: REVEAL_EASE,
              }}
              className="mt-32 border-y border-[#182017]/15 py-12 md:mt-48 md:py-16"
            >

              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

                <p className="text-[8px] uppercase tracking-[0.45em] text-[#8f7446]">
                  The idea
                </p>

                <p className="max-w-4xl font-display text-3xl font-light leading-tight md:text-5xl">
                  Your room should feel like part of the
                  landscape — not a place separated from it.
                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — ROOM COLLECTION
      ===================================================== */}

      <section className="bg-[#10150f]">

        <div className="mx-auto max-w-[1600px]">

          {rooms.map((room, index) => (

            <article
              key={room.slug}
              className="relative border-b border-white/10 px-6 py-28 md:px-12 md:py-40"
            >

              <div
                className={`grid gap-16 md:grid-cols-12 md:items-center md:gap-10 ${
                  index % 2 !== 0
                    ? "md:[&>.room-image]:col-start-6 md:[&>.room-image]:col-end-13 md:[&>.room-info]:col-start-1 md:[&>.room-info]:col-end-6 md:[&>.room-info]:row-start-1"
                    : ""
                }`}
              >

                {/* Image */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 60,
                    clipPath: "inset(8% 0% 8% 0%)",
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(0% 0% 0% 0%)",
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 1.3,
                    ease: REVEAL_EASE,
                  }}
                  className="room-image group relative md:col-span-8"
                >

                  <Link
                    to={`/rooms/${room.slug}`}
                    className="relative block overflow-hidden"
                  >

                    <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">

                      <motion.img
                        src={room.image}
                        alt={room.name}
                        className="h-full w-full object-cover"
                        whileHover={{
                          scale: 1.045,
                        }}
                        transition={{
                          duration: 1.3,
                          ease: EASE,
                        }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />

                    </div>


                    {/* Image number */}

                    <div className="absolute left-6 top-6">

                      <p className="text-[8px] uppercase tracking-[0.45em] text-white/60">
                        0{index + 1}
                      </p>

                    </div>


                    {/* Hover label */}

                    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">

                      <p className="text-[8px] uppercase tracking-[0.4em] text-white/50">
                        View residence
                      </p>

                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/10 backdrop-blur-sm transition duration-500 group-hover:border-[#d6bb85] group-hover:bg-[#d6bb85]">

                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.2}
                          className="text-white transition duration-500 group-hover:text-[#10150f]"
                        />

                      </div>

                    </div>

                  </Link>

                </motion.div>


                {/* Information */}

                <motion.div
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.25,
                  }}
                  className="room-info relative z-10 md:col-span-4"
                >

                  <p className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]">
                    {room.category}
                  </p>

                  <div className="mt-6 h-px w-12 bg-[#c5a46d]" />


                  <h3 className="mt-8 font-display text-5xl font-light leading-[0.84] tracking-[-0.035em] md:text-7xl">

                    {room.name}

                  </h3>


                  <p className="mt-8 max-w-sm text-xs leading-7 text-white/45">
                    {room.description}
                  </p>


                  <div className="mt-9 flex items-center gap-5">

                    <span className="h-px w-8 bg-white/15" />

                    <p className="text-[8px] uppercase tracking-[0.35em] text-white/35">
                      {room.details}
                    </p>

                  </div>


                  <Link
                    to={`/rooms/${room.slug}`}
                    className="group mt-10 inline-flex items-center gap-4 border-b border-[#c5a46d]/40 pb-3 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85]"
                  >

                    Explore residence

                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.2}
                      className="transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />

                  </Link>

                </motion.div>

              </div>


              {/* Editorial index */}

              <div className="pointer-events-none absolute bottom-8 right-8 hidden md:block">

                <p className="font-display text-7xl font-light text-white/[0.035]">
                  0{index + 1}
                </p>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* =====================================================
          04 — THE DETAILS
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="mx-auto max-w-[1500px] px-6 py-36 md:px-16 md:py-52">

          <div className="grid gap-20 md:grid-cols-[0.5fr_1.5fr]">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.3,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                04 / The Details
              </p>

              <div className="mt-7 h-px w-14 bg-[#8f7446]" />

              <p className="mt-8 max-w-[180px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                Everything considered
              </p>

            </motion.div>


            <motion.div
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 1,
                ease: EASE,
              }}
            >

              <h2 className="font-display text-5xl font-light leading-[0.88] tracking-[-0.035em] md:text-8xl">

                Everything you need.

                <br />

                <span className="italic text-[#777a6c]">
                  Nothing you don't.
                </span>

              </h2>


              <p className="mt-10 max-w-xl text-sm leading-8 text-[#182017]/55">
                The essentials are quietly taken care of,
                leaving you free to pay attention to the
                things that matter — the landscape, the
                people and the experience of being here.
              </p>


              {/* Dossier */}

              <div className="mt-16 border-t border-[#182017]/15">

                {[
                  ["01", "Private bathrooms"],
                  ["02", "Garden surroundings"],
                  ["03", "Wi-Fi"],
                  ["04", "Housekeeping"],
                  ["05", "Breakfast"],
                  ["06", "24-hour assistance"],
                ].map(([number, item]) => (

                  <div
                    key={number}
                    className="group flex items-center justify-between border-b border-[#182017]/15 py-6 transition duration-500 hover:px-3"
                  >

                    <div className="flex items-center gap-7">

                      <span className="text-[8px] tracking-[0.35em] text-[#8f7446]">
                        {number}
                      </span>

                      <span className="text-[10px] uppercase tracking-[0.25em] text-[#182017]/55">
                        {item}
                      </span>

                    </div>

                    <span className="h-1.5 w-1.5 rounded-full bg-[#8f7446]/40 transition duration-500 group-hover:bg-[#8f7446]" />

                  </div>

                ))}

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          05 — FINAL INVITATION
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#080b08]">

        <div className="relative flex min-h-[80vh] items-center justify-center px-6 py-32 text-center md:min-h-[90vh] md:py-48">

          {/* Atmospheric glow */}

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c5a46d]/[0.035] blur-[120px]" />


          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 1.2,
              ease: EASE,
            }}
            className="relative z-10 max-w-6xl"
          >

            <p className="text-[8px] uppercase tracking-[0.55em] text-[#c5a46d]">
              05 / Your stay
            </p>

            <div className="mx-auto mt-7 h-px w-14 bg-[#c5a46d]" />


            <h2 className="mt-10 font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">

              Your room.

              <br />

              <span className="italic text-white/35">
                Your rhythm.
              </span>

            </h2>


            <p className="mx-auto mt-10 max-w-md text-sm leading-7 text-white/35">
              Come for the room.
              <br />
              Stay for everything beyond it.
            </p>


            <Link
              to="/book"
              className="group mt-12 inline-flex items-center gap-5 border border-[#c5a46d] px-8 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
            >

              Book your stay

              <ArrowUpRight
                size={14}
                strokeWidth={1.2}
                className="transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </Link>

          </motion.div>


          {/* Bottom strip */}

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 px-6 py-6 md:px-12">

            <div className="mx-auto flex max-w-[1500px] items-center justify-between">

              <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
                Mount Meru Game Lodge
              </p>

              <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
                Usa River · Tanzania
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}