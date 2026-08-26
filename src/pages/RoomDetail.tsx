import { motion, useScroll, useTransform } from "framer-motion"
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
} from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { useRef } from "react"

const EASE = [0.16, 1, 0.3, 1] as const
const REVEAL_EASE = [0.76, 0, 0.24, 1] as const

const rooms = {
  "double-deluxe": {
    name: "Double Deluxe",
    category: "The Residence",
    description:
      "A peaceful retreat surrounded by the gardens of Mount Meru Game Lodge.",
    hero: "/images/rooms/double-deluxe.jpg",
    detail: "/images/rooms/double-deluxe-detail.jpg",
    bathroom: "/images/rooms/double-deluxe-bathroom.jpg",
    guests: "2 Guests",
    bed: "King Bed",
    size: "Garden Residence",
  },

  "double-deluxe-extra": {
    name: "Double Deluxe Extra",
    category: "The Residence",
    description:
      "More space, more privacy and a deeper connection with the surrounding estate.",
    hero: "/images/rooms/double-deluxe-extra.jpg",
    detail: "/images/rooms/double-deluxe-extra-detail.jpg",
    bathroom: "/images/rooms/double-deluxe-extra-bathroom.jpg",
    guests: "2 Guests",
    bed: "King Bed",
    size: "Garden Residence",
  },

  "twin-deluxe": {
    name: "Twin Deluxe",
    category: "The Residence",
    description:
      "An elegant garden-facing room designed for slow mornings and quiet evenings.",
    hero: "/images/rooms/twin-deluxe.jpg",
    detail: "/images/rooms/twin-deluxe-detail.jpg",
    bathroom: "/images/rooms/twin-deluxe-bathroom.jpg",
    guests: "2 Guests",
    bed: "Twin Beds",
    size: "Garden Residence",
  },
}

const amenities = [
  "Private bathroom",
  "Garden surroundings",
  "Wi-Fi",
  "Daily housekeeping",
  "Breakfast",
  "24-hour assistance",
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

export default function RoomDetail() {
  const { roomSlug } = useParams()

  const room =
    rooms[roomSlug as keyof typeof rooms] ??
    rooms["double-deluxe"]

  const heroRef = useRef<HTMLElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const heroImageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "16%"]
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
          initial={{
            scale: 1.12,
          }}
          animate={{
            scale: 1,
          }}
          transition={{
            duration: 2.2,
            ease: EASE,
          }}
          className="absolute inset-[-8%]"
        >

          <img
            src={room.hero}
            alt={room.name}
            className="h-full w-full object-cover"
          />

        </motion.div>


        {/* Cinematic overlays */}

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#10150f] via-black/10 to-black/45" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />


        {/* Back navigation */}

        <motion.div
          initial={{
            opacity: 0,
            x: -15,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.9,
            delay: 0.6,
            ease: EASE,
          }}
          className="absolute left-6 top-28 z-20 md:left-12"
        >

          <Link
            to="/rooms"
            className="group inline-flex items-center gap-3 text-[8px] uppercase tracking-[0.35em] text-white/50 transition duration-500 hover:text-white"
          >

            <ArrowLeft
              size={13}
              strokeWidth={1.2}
              className="transition duration-500 group-hover:-translate-x-1"
            />

            All residences

          </Link>

        </motion.div>


        {/* Room number */}

        <div className="absolute right-6 top-32 z-10 md:right-12">

          <p className="text-[8px] uppercase tracking-[0.45em] text-white/35">
            Residence
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/20">
            01 / 03
          </p>

        </div>


        {/* Main title */}

        <div className="absolute inset-0 z-10 flex items-end px-6 pb-24 md:px-16 md:pb-32">

          <div className="mx-auto w-full max-w-[1500px]">

            <motion.div
              initial={{
                opacity: 0,
                y: 55,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1.25,
                delay: 0.35,
                ease: EASE,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.55em] text-[#d6bb85]">
                {room.category}
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

              <h1 className="mt-8 max-w-6xl font-display text-[15vw] font-light leading-[0.75] tracking-[-0.06em] md:text-[11rem]">
                {room.name}
              </h1>


              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3">

                <span className="text-[8px] uppercase tracking-[0.35em] text-white/50">
                  {room.guests}
                </span>

                <span className="text-[8px] uppercase tracking-[0.35em] text-white/50">
                  {room.bed}
                </span>

                <span className="text-[8px] uppercase tracking-[0.35em] text-white/50">
                  {room.size}
                </span>

              </div>

            </motion.div>

          </div>

        </div>


        {/* Scroll */}

        <motion.div
          animate={{
            y: [0, 7, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
        >

          <ArrowDown
            size={15}
            strokeWidth={1}
            className="text-[#c5a46d]"
          />

        </motion.div>

      </section>


      {/* =====================================================
          02 — THE STORY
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
                  amount: 0.3,
                }}
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  02 / Inside the residence
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[190px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  A private corner of the estate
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

                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.82] tracking-[-0.045em] md:text-[9rem]">

                  A quiet place

                  <br />

                  <span className="italic text-[#777a6c]">
                    to return to.
                  </span>

                </h2>


                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55 md:ml-[12%]">
                  {room.description} Every detail is designed
                  to give you a sense of space, calm and connection
                  with the gardens beyond.
                </p>

              </motion.div>

            </div>


            {/* Small editorial statement */}

            <motion.div
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1,
                ease: EASE,
              }}
              className="mt-32 border-y border-[#182017]/15 py-10 md:mt-44 md:py-14"
            >

              <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">

                <p className="text-[8px] uppercase tracking-[0.45em] text-[#8f7446]">
                  The atmosphere
                </p>

                <p className="max-w-3xl font-display text-2xl font-light leading-tight md:text-4xl">
                  Mornings begin quietly.
                  Evenings take their time.
                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — THE ROOM
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-28 md:px-16 md:py-40">

        <div className="mx-auto max-w-[1500px]">

          <div className="mb-10 flex items-end justify-between md:mb-14">

            <div>

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                03 / The residence
              </p>

              <div className="mt-6 h-px w-12 bg-[#c5a46d]" />

            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.4em] text-white/25 md:block">
              Interior study
            </p>

          </div>


          <motion.div
            initial={{
              opacity: 0,
              clipPath: "inset(8% 0% 8% 0%)",
            }}
            whileInView={{
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0%)",
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 1.4,
              ease: REVEAL_EASE,
            }}
            className="group relative overflow-hidden"
          >

            <motion.img
              initial={{
                scale: 1.06,
              }}
              whileInView={{
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1.6,
                ease: EASE,
              }}
              whileHover={{
                scale: 1.025,
              }}
              src={room.detail}
              alt={`${room.name} interior`}
              className="aspect-[16/9] h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between md:bottom-10 md:left-10 md:right-10">

              <p className="text-[8px] uppercase tracking-[0.4em] text-white/50">
                {room.name}
              </p>

              <p className="text-[8px] uppercase tracking-[0.4em] text-white/35">
                The interior
              </p>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          04 — DETAILS
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-36 md:px-16 md:py-52">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-20 md:grid-cols-[0.7fr_1.3fr] md:items-start">

              {/* Left */}

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  04 / The details
                </p>

                <div className="mt-7 h-px w-14 bg-[#8f7446]" />

                <h2 className="mt-10 font-display text-5xl font-light leading-[0.85] tracking-[-0.035em] md:text-7xl">

                  Everything

                  <br />

                  <span className="italic text-[#777a6c]">
                    considered.
                  </span>

                </h2>

              </motion.div>


              {/* Amenities */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 1,
                  ease: EASE,
                }}
                className="border-t border-[#182017]/15"
              >

                {amenities.map((amenity, index) => (

                  <div
                    key={amenity}
                    className="group flex items-center justify-between border-b border-[#182017]/15 py-6 transition duration-500 hover:px-3"
                  >

                    <div className="flex items-center gap-7">

                      <span className="text-[8px] tracking-[0.35em] text-[#8f7446]">
                        0{index + 1}
                      </span>

                      <span className="text-[9px] uppercase tracking-[0.25em] text-[#182017]/55">
                        {amenity}
                      </span>

                    </div>

                    <Check
                      size={13}
                      strokeWidth={1}
                      className="text-[#8f7446] opacity-50 transition duration-500 group-hover:opacity-100"
                    />

                  </div>

                ))}

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          05 — BATHROOM / PRIVATE MOMENT
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-28 md:px-16 md:py-40">

        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-12 md:grid-cols-12 md:items-end">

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
              className="md:col-span-4"
            >

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                05 / The private side
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

              <h2 className="mt-10 font-display text-5xl font-light leading-[0.85] md:text-7xl">

                Slow down.

                <br />

                <span className="italic text-white/35">
                  Stay longer.
                </span>

              </h2>

            </motion.div>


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
              className="md:col-span-7 md:col-start-6"
            >

              <div className="group overflow-hidden">

                <motion.img
                  src={room.bathroom}
                  alt={`${room.name} bathroom`}
                  className="aspect-[4/5] w-full object-cover md:aspect-[5/4]"
                  whileHover={{
                    scale: 1.035,
                  }}
                  transition={{
                    duration: 1.3,
                    ease: EASE,
                  }}
                />

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          06 — STAY INFORMATION
      ===================================================== */}

      <section className="border-y border-white/10 bg-[#10150f]">

        <div className="mx-auto grid max-w-[1500px] md:grid-cols-3">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            className="border-b border-white/10 p-8 md:border-b-0 md:border-r md:p-16"
          >

            <p className="text-[8px] uppercase tracking-[0.4em] text-[#c5a46d]">
              Guests
            </p>

            <p className="mt-7 font-display text-4xl font-light">
              {room.guests}
            </p>

          </motion.div>


          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.1,
            }}
            className="border-b border-white/10 p-8 md:border-b-0 md:border-r md:p-16"
          >

            <p className="text-[8px] uppercase tracking-[0.4em] text-[#c5a46d]">
              Sleeping
            </p>

            <p className="mt-7 font-display text-4xl font-light">
              {room.bed}
            </p>

          </motion.div>


          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.2,
            }}
            className="p-8 md:p-16"
          >

            <p className="text-[8px] uppercase tracking-[0.4em] text-[#c5a46d]">
              Setting
            </p>

            <p className="mt-7 font-display text-4xl font-light">
              Within the gardens
            </p>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          07 — FINAL INVITATION
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#080b08]">

        <div className="relative flex min-h-[85vh] items-center justify-center px-6 py-32 text-center md:min-h-[90vh] md:py-48">

          {/* Ambient light */}

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c5a46d]/[0.035] blur-[120px]" />


          <motion.div
            initial={{
              opacity: 0,
              y: 55,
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
              07 / Your stay
            </p>

            <div className="mx-auto mt-7 h-px w-14 bg-[#c5a46d]" />


            <h2 className="mt-10 font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">

              Make it

              <br />

              <span className="italic text-white/35">
                yours.
              </span>

            </h2>


            <p className="mx-auto mt-10 max-w-md text-sm leading-7 text-white/35">
              Your private corner of Mount Meru
              is waiting.
            </p>


            <Link
              to="/book"
              className="group mt-12 inline-flex items-center gap-5 border border-[#c5a46d] px-8 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
            >

              Enquire about this residence

              <ArrowUpRight
                size={14}
                strokeWidth={1.2}
                className="transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </Link>

          </motion.div>


          {/* Bottom information */}

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 px-6 py-6 md:px-12">

            <div className="mx-auto flex max-w-[1500px] items-center justify-between">

              <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
                {room.name}
              </p>

              <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
                Mount Meru · Tanzania
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}