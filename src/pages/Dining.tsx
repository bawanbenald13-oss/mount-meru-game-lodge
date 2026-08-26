import { motion, useScroll, useTransform } from "framer-motion"
import {
  ArrowDown,
  ArrowUpRight,
  Utensils,
  Wine,
} from "lucide-react"
import { Link } from "react-router-dom"
import { useRef } from "react"

const EASE = [0.16, 1, 0.3, 1] as const
const REVEAL_EASE = [0.76, 0, 0.24, 1] as const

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

export default function Dining() {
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
            src="/images/dining/dining-hero.jpg"
            alt="Dining at Mount Meru Game Lodge"
            className="h-full w-full object-cover"
          />

        </motion.div>


        {/* Cinematic treatment */}

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#10150f] via-black/10 to-black/50" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />


        {/* Coordinates */}

        <div className="absolute left-6 top-32 z-10 md:left-12">

          <p className="text-[8px] uppercase tracking-[0.45em] text-white/45">
            03°22′ S
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/25">
            36°51′ E
          </p>

        </div>


        {/* Main title */}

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
              Dining at the Estate
            </p>

            <h1 className="font-display text-[18vw] font-light leading-[0.72] tracking-[-0.06em] md:text-[12rem]">
              At the Table
            </h1>

            <p className="mt-8 font-display text-2xl font-light italic text-white/55 md:text-4xl">
              where the landscape becomes part of dinner.
            </p>

          </motion.div>

        </div>


        {/* Bottom details */}

        <div className="absolute bottom-8 left-6 right-6 z-10 md:left-12 md:right-12">

          <div className="flex items-end justify-between">

            <div>

              <p className="text-[8px] uppercase tracking-[0.45em] text-white/45">
                Mount Meru Game Lodge
              </p>

              <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/25">
                Northern Tanzania
              </p>

            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.4em] text-white/25 md:block">
              01 / 05
            </p>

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
          className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2"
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
                  amount: 0.3,
                }}
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  02 / The philosophy
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[190px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  Food shaped by place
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

                  Simple.

                  <br />

                  <span className="italic text-[#777a6c]">
                    Seasonal.
                  </span>

                  <br />

                  Rooted.

                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55 md:ml-[12%]">
                  Dining at Mount Meru is shaped by the rhythm
                  of the estate. Fresh ingredients, generous
                  flavours and the influence of Northern Tanzania
                  come together without losing sight of what
                  matters most: the experience of sharing a table.
                </p>

              </motion.div>

            </div>


            {/* Statement */}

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
                  Our approach
                </p>

                <p className="max-w-4xl font-display text-2xl font-light leading-tight md:text-4xl">
                  Nothing complicated. Just good food,
                  beautiful surroundings and time well spent.
                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — THE DINING EXPERIENCE
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-36 md:px-16 md:py-52">

        <div className="mx-auto max-w-[1500px]">

          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                03 / The experience
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

            </motion.div>

            <p className="max-w-md text-sm leading-7 text-white/35">
              Meals here are never simply meals.
              They are part of the rhythm of the day.
            </p>

          </div>


          {/* Main image */}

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
            className="group relative mt-20 overflow-hidden"
          >

            <motion.img
              src="/images/dining/dining-main.jpg"
              alt="Dining experience"
              className="aspect-[16/9] h-full w-full object-cover"
              whileHover={{
                scale: 1.025,
              }}
              transition={{
                duration: 1.3,
                ease: EASE,
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between md:bottom-12 md:left-12 md:right-12">

              <div>

                <p className="text-[8px] uppercase tracking-[0.45em] text-white/45">
                  The table
                </p>

                <h3 className="mt-3 font-display text-4xl font-light md:text-6xl">
                  Come hungry.
                </h3>

              </div>

              <Utensils
                size={20}
                strokeWidth={1}
                className="hidden text-[#d6bb85] md:block"
              />

            </div>

          </motion.div>


          {/* Three experiences */}

          <div className="mt-20 grid border-y border-white/10 md:grid-cols-3">

            {[
              {
                number: "01",
                title: "Breakfast",
                text: "Begin slowly with fresh flavours, warm coffee and the gardens waking around you.",
              },
              {
                number: "02",
                title: "Lunch",
                text: "Long afternoons call for generous plates, cool drinks and nowhere else to be.",
              },
              {
                number: "03",
                title: "Dinner",
                text: "As the light fades, the table becomes a place for conversation and lingering.",
              },
            ].map((item) => (

              <motion.div
                key={item.number}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                }}
                className="border-b border-white/10 p-8 last:border-b-0 md:border-b-0 md:border-r md:p-12 md:last:border-r-0"
              >

                <p className="text-[8px] tracking-[0.4em] text-[#c5a46d]">
                  {item.number}
                </p>

                <h3 className="mt-8 font-display text-3xl font-light">
                  {item.title}
                </h3>

                <p className="mt-6 text-xs leading-6 text-white/35">
                  {item.text}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          04 — THE BAR / EVENING
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-36 md:px-16 md:py-52">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-20 md:grid-cols-12 md:items-center">

              {/* Image */}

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
                  duration: 1.1,
                  ease: EASE,
                }}
                className="md:col-span-7"
              >

                <div className="group relative overflow-hidden">

                  <motion.img
                    src="/images/dining/bar.jpg"
                    alt="Evening drinks at Mount Meru Game Lodge"
                    className="aspect-[4/5] w-full object-cover md:aspect-[5/6]"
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


              {/* Text */}

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                className="md:col-span-5"
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  04 / After sunset
                </p>

                <div className="mt-7 h-px w-14 bg-[#8f7446]" />

                <h2 className="mt-10 font-display text-6xl font-light leading-[0.82] tracking-[-0.04em] md:text-[7rem]">

                  Stay for

                  <br />

                  <span className="italic text-[#777a6c]">
                    another.
                  </span>

                </h2>

                <p className="mt-10 max-w-md text-sm leading-8 text-[#182017]/55">
                  When dinner ends, there is no need to rush.
                  Settle into the evening with something from
                  the bar, a quiet conversation and the sound
                  of the estate after dark.
                </p>

                <div className="mt-10 flex items-center gap-4 text-[#8f7446]">

                  <Wine
                    size={18}
                    strokeWidth={1}
                  />

                  <span className="text-[8px] uppercase tracking-[0.35em]">
                    Evening service
                  </span>

                </div>

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          05 — PRIVATE DINING
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#080b08]">

        <div className="relative min-h-[80vh]">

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
            src="/images/dining/private-dining.jpg"
            alt="Private dining at Mount Meru Game Lodge"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#080b08] via-black/10 to-[#080b08]/20" />


          <div className="relative z-10 flex min-h-[80vh] items-end px-6 py-24 md:px-16 md:py-32">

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
                  05 / Something more private
                </p>

                <h2 className="mt-8 max-w-6xl font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[9rem]">

                  A table

                  <br />

                  <span className="italic text-white/40">
                    of your own.
                  </span>

                </h2>

                <p className="mt-10 max-w-lg text-sm leading-7 text-white/40">
                  For moments that deserve their own setting,
                  dining can move beyond the main table and
                  become something entirely personal.
                </p>

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          06 — FINAL INVITATION
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#10150f]">

        <div className="flex min-h-[80vh] items-center justify-center px-6 py-32 text-center md:min-h-[85vh] md:py-48">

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
              06 / Your table awaits
            </p>

            <div className="mx-auto mt-7 h-px w-14 bg-[#c5a46d]" />

            <h2 className="mt-10 font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">

              Come for

              <br />

              <span className="italic text-white/35">
                the stay.
              </span>

              <br />

              Stay for

              <br />

              <span className="text-[#d6bb85]">
                the table.
              </span>

            </h2>

            <Link
              to="/book"
              className="group mt-14 inline-flex items-center gap-5 border border-[#c5a46d] px-8 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
            >

              Plan your stay

              <ArrowUpRight
                size={14}
                strokeWidth={1.2}
                className="transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </Link>

          </motion.div>


          {/* Bottom line */}

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 px-6 py-6 md:px-12">

            <div className="mx-auto flex max-w-[1500px] items-center justify-between">

              <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
                Mount Meru Game Lodge
              </p>

              <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
                Dining · Tanzania
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}