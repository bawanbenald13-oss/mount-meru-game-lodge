import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { useRef } from "react"

const EASE = [0.16, 1, 0.3, 1] as const
const REVEAL_EASE = [0.76, 0, 0.24, 1] as const

const reveal = {
  hidden: {
    opacity: 0,
    y: 50,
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

export default function Lodge() {
  const heroRef = useRef<HTMLElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const heroImageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "18%"]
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
            src="/images/lodge/main-house.jpg"
            alt="Mount Meru Game Lodge estate"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-[#10150f]" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />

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
            03°22′ S
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/35">
            36°51′ E
          </p>
        </motion.div>

        {/* Central title */}

        <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 45,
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
              Mount Meru Game Lodge
            </p>

            <h1 className="font-display text-[17vw] font-light leading-[0.72] tracking-[-0.06em] md:text-[12rem]">
              The Estate
            </h1>

            <p className="mt-8 font-display text-2xl font-light italic text-white/65 md:text-4xl">
              a place with a pulse of its own.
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
            y: [0, 6, 0],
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
          02 — THE HOUSE
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">
        <div className="px-6 py-32 md:px-16 md:py-52">
          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-20 md:grid-cols-[0.45fr_1.55fr]">

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.4,
                }}
              >
                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  02 / The House
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[180px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  A private estate beneath Mount Meru
                </p>
              </motion.div>

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
              >
                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.83] tracking-[-0.045em] md:text-[9rem]">
                  More than
                  <br />

                  <span className="italic text-[#777a6c]">
                    a lodge.
                  </span>

                  <br />

                  A sense
                  <br />

                  <span className="italic text-[#777a6c]">
                    of belonging.
                  </span>
                </h2>
              </motion.div>

            </div>


            {/* Main architectural image */}

            <div className="relative mt-28 md:mt-40">

              <motion.div
                initial={{
                  clipPath: "inset(12% 0% 12% 0%)",
                  opacity: 0,
                }}
                whileInView={{
                  clipPath: "inset(0% 0% 0% 0%)",
                  opacity: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 1.5,
                  ease: REVEAL_EASE,
                }}
                className="relative h-[68vh] min-h-[520px] overflow-hidden"
              >
                <motion.img
                  whileHover={{
                    scale: 1.035,
                  }}
                  transition={{
                    duration: 1.4,
                    ease: EASE,
                  }}
                  src="/images/lodge/main-house.jpg"
                  alt="Historic main house at Mount Meru Game Lodge"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              </motion.div>


              {/* Floating editorial plaque */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 30,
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
                  duration: 0.9,
                  delay: 0.2,
                  ease: EASE,
                }}
                className="relative ml-auto mt-[-55px] w-[88%] bg-[#f0eadf] p-7 md:absolute md:bottom-[-50px] md:right-10 md:mt-0 md:w-[390px] md:p-10"
              >
                <p className="text-[8px] uppercase tracking-[0.45em] text-[#8f7446]">
                  The original estate
                </p>

                <p className="mt-5 font-display text-3xl font-light leading-tight md:text-4xl">
                  A house surrounded
                  <br />
                  by living landscape.
                </p>

                <p className="mt-6 text-xs leading-6 text-[#182017]/55">
                  The character of Mount Meru is found in
                  the relationship between the house, the
                  gardens and the landscape beyond.
                </p>

                <Link
                  to="/about"
                  className="group mt-7 inline-flex items-center gap-3 text-[8px] uppercase tracking-[0.35em] text-[#8f7446]"
                >
                  Our story

                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.2}
                    className="transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </motion.div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          03 — WITHIN THE ESTATE
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-36 md:px-16 md:py-56">

        <div className="mx-auto max-w-[1500px]">

          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.4,
              }}
            >
              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                03 / Within the estate
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />
            </motion.div>

            <motion.p
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.3,
              }}
              className="max-w-md text-sm leading-7 text-white/40"
            >
              Here, the landscape is not decoration.
              It is part of the experience.
            </motion.p>

          </div>


          <div className="relative mt-24 md:mt-40">

            {/* Garden image */}

            <motion.div
              initial={{
                opacity: 0,
                x: -50,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 1.2,
                ease: EASE,
              }}
              className="group relative h-[65vh] min-h-[520px] w-full overflow-hidden md:w-[70%]"
            >
              <motion.img
                src="/images/lodge/garden-path.jpg"
                alt="Garden path at Mount Meru Game Lodge"
                className="h-full w-full object-cover"
                whileHover={{
                  scale: 1.045,
                }}
                transition={{
                  duration: 1.5,
                  ease: EASE,
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 md:bottom-10 md:left-10">
                <p className="text-[8px] uppercase tracking-[0.45em] text-white/50">
                  Within the estate
                </p>

                <p className="mt-2 font-display text-3xl font-light text-white md:text-4xl">
                  Follow the quiet.
                </p>
              </div>
            </motion.div>


            {/* Editorial text */}

            <motion.div
              initial={{
                opacity: 0,
                x: 30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: EASE,
              }}
              className="mt-14 md:absolute md:right-0 md:top-8 md:mt-0 md:w-[30%]"
            >
              <p className="font-display text-3xl font-light leading-[1.08] md:text-5xl">
                Not landscaping.

                <br />

                <span className="italic text-white/40">
                  A living world.
                </span>
              </p>

              <p className="mt-7 max-w-sm text-sm leading-7 text-white/45">
                Mature trees, shaded paths and hidden
                corners give the estate its own rhythm.
                There is no need to rush through it.
              </p>

              <div className="mt-10 flex items-center gap-5">
                <div className="h-px w-12 bg-[#c5a46d]" />

                <p className="text-[8px] uppercase tracking-[0.4em] text-[#c5a46d]">
                  Take your time
                </p>
              </div>
            </motion.div>


            {/* Garden detail */}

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
                amount: 0.2,
              }}
              transition={{
                duration: 1,
                delay: 0.25,
                ease: EASE,
              }}
              className="relative mt-12 h-[360px] w-full overflow-hidden md:absolute md:bottom-[-120px] md:right-0 md:mt-0 md:h-[340px] md:w-[34%]"
            >
              <motion.img
                src="/images/lodge/garden-detail.jpg"
                alt="Botanical detail in the gardens"
                className="h-full w-full object-cover"
                whileHover={{
                  scale: 1.05,
                }}
                transition={{
                  duration: 1.3,
                  ease: EASE,
                }}
              />
            </motion.div>

          </div>

        </div>


        <div className="mt-40 border-t border-white/10 px-0 py-7 md:mt-48">

          <div className="mx-auto flex max-w-[1600px] items-center justify-between">

            <p className="text-[8px] uppercase tracking-[0.4em] text-white/30">
              The estate · Mount Meru
            </p>

            <p className="text-[8px] uppercase tracking-[0.4em] text-white/30">
              03 / 05
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          04 — A SENSE OF PLACE
      ===================================================== */}

      <section className="overflow-hidden bg-[#e9e3d6] text-[#182017]">

        <div className="mx-auto max-w-[1600px] px-6 py-36 md:px-12 md:py-52">

          <div className="flex flex-col justify-between gap-16 md:flex-row md:items-end">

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
                04 / A Sense of Place
              </p>

              <div className="mt-7 h-px w-14 bg-[#8f7446]" />
            </motion.div>


            <motion.h2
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
                amount: 0.3,
              }}
              transition={{
                duration: 1,
                ease: EASE,
              }}
              className="max-w-5xl font-display text-6xl font-light leading-[0.85] tracking-[-0.04em] md:text-[8rem]"
            >
              Nothing
              <br />

              <span className="italic text-[#777a6c]">
                hurried.
              </span>
            </motion.h2>

          </div>


          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.25,
            }}
            className="mt-20 grid gap-10 md:mt-32 md:grid-cols-[1fr_0.7fr]"
          >

            <p className="max-w-4xl font-display text-4xl font-light leading-[1.02] md:text-6xl">
              A historic garden estate where northern
              Tanzania unfolds slowly around you.
            </p>

            <p className="max-w-md self-end text-sm leading-8 text-[#182017]/55">
              Mount Meru rewards attention. The longer
              you stay, the more the estate reveals:
              changing light, distant mountain air,
              birds moving through the trees and the
              gentle rhythm of a place that has been
              here for generations.
            </p>

          </motion.div>


          {/* Facts */}

          <div className="mt-28 grid border-y border-[#182017]/15 md:mt-40 md:grid-cols-4">

            {[
              ["01", "Garden estate"],
              ["02", "Mount Meru"],
              ["03", "Northern Tanzania"],
              ["04", "Since 1959"],
            ].map(([number, label]) => (
              <div
                key={number}
                className="border-b border-[#182017]/15 px-5 py-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <p className="text-[8px] tracking-[0.4em] text-[#8f7446]">
                  {number}
                </p>

                <p className="mt-6 font-display text-2xl font-light">
                  {label}
                </p>
              </div>
            ))}

          </div>


          {/* Closing editorial statement */}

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
              amount: 0.2,
            }}
            transition={{
              duration: 1.1,
              ease: EASE,
            }}
            className="relative mt-32 overflow-hidden md:mt-48"
          >

            <div className="relative h-[55vh] min-h-[450px]">

              <img
                src="/images/lodge/main-house.jpg"
                alt="Mount Meru Game Lodge estate"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/35" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />


              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">

                <p className="text-[8px] uppercase tracking-[0.45em] text-white/50">
                  The feeling of place
                </p>

                <p className="mt-4 max-w-3xl font-display text-4xl font-light leading-[0.9] text-white md:text-7xl">
                  Some places are visited.
                  <br />

                  <span className="italic text-white/50">
                    Others stay with you.
                  </span>
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          05 — THE INVITATION
      ===================================================== */}

      <section className="relative min-h-[85vh] overflow-hidden bg-[#080b08]">

        {/* Image background */}

        <div className="absolute inset-0">

          <motion.img
            initial={{
              scale: 1.08,
            }}
            whileInView={{
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 2,
              ease: EASE,
            }}
            src="/images/lodge/main-house.jpg"
            alt="Mount Meru Game Lodge"
            className="h-full w-full object-cover opacity-45"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#080b08] via-black/25 to-[#080b08]/20" />

        </div>


        <div className="relative z-10 flex min-h-[85vh] items-end px-6 py-20 md:px-16 md:py-28">

          <div className="mx-auto w-full max-w-[1500px]">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.25,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.55em] text-[#d6bb85]">
                05 / Your stay
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />


              <h2 className="mt-10 max-w-6xl font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">

                Stay a while.

                <br />

                <span className="italic text-white/40">
                  Let the estate
                </span>

                <br />

                <span className="text-[#d6bb85]">
                  become yours.
                </span>

              </h2>


              <div className="mt-12 flex flex-col gap-5 sm:flex-row">

                <Link
                  to="/rooms"
                  className="group inline-flex w-fit items-center gap-5 border border-[#c5a46d] px-7 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
                >
                  Explore rooms

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                    className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>


                <Link
                  to="/book"
                  className="group inline-flex w-fit items-center gap-4 px-4 py-5 text-[8px] uppercase tracking-[0.35em] text-white/45 transition duration-500 hover:text-white"
                >
                  Plan your stay

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                    className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

              </div>

            </motion.div>

          </div>

        </div>


        {/* Footer strip */}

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

      </section>

    </main>
  )
}