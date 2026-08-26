import { motion } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

const reveal = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function About() {
  return (
    <main className="overflow-hidden bg-[#10150f] text-[#f3efe6]">

      {/* =====================================================
          01 — ARRIVAL
      ===================================================== */}

      <section className="relative min-h-screen overflow-hidden">

        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-[-8%]"
        >
          <img
            src="/images/about/about-hero.jpg"
            alt="Mount Meru Game Lodge estate"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-[#10150f]" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />

        {/* Coordinates */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1,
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

        {/* Hero title */}

        <div className="relative z-10 flex min-h-screen items-center justify-center px-6">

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
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-center"
          >
            <p className="mb-7 text-[8px] uppercase tracking-[0.6em] text-[#d6bb85]">
              Mount Meru Game Lodge
            </p>

            <h1 className="font-display text-[18vw] font-light leading-[0.72] tracking-[-0.065em] md:text-[12rem]">
              Our Story
            </h1>

            <p className="mx-auto mt-8 max-w-lg font-display text-xl font-light italic text-white/60 md:text-3xl">
              A place shaped by time,
              <br className="hidden md:block" />
              landscape and people.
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

        {/* Scroll indicator */}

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
          02 — THE BEGINNING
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
                  amount: 0.35,
                }}
              >
                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  02 / The beginning
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[190px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  A heritage estate beneath Mount Meru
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
                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.84] tracking-[-0.045em] md:text-[8.5rem]">
                  Some places
                  <br />

                  <span className="italic text-[#777a6c]">
                    are built.
                  </span>

                  <br />

                  Others
                  <br />

                  <span className="italic text-[#777a6c]">
                    become.
                  </span>
                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  Mount Meru Game Lodge is part of a landscape
                  that has always been bigger than the buildings
                  themselves. Its character comes from the gardens,
                  the mountain air, the old trees and the quiet
                  rhythm of life around them.
                </p>
              </motion.div>

            </div>


            {/* Heritage image */}

            <div className="relative mt-28 md:mt-44">

              <motion.div
                initial={{
                  clipPath: "inset(10% 0% 10% 0%)",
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
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="relative h-[70vh] min-h-[520px] overflow-hidden"
              >
                <motion.img
                  whileHover={{ scale: 1.035 }}
                  transition={{ duration: 1.4 }}
                  src="/images/about/heritage.jpg"
                  alt="Heritage architecture at Mount Meru Game Lodge"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </motion.div>


              {/* Floating story card */}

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
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.2,
                }}
                className="relative ml-auto mt-[-50px] w-[88%] bg-[#f0eadf] p-7 md:absolute md:bottom-[-55px] md:right-10 md:mt-0 md:w-[400px] md:p-10"
              >
                <p className="text-[8px] uppercase tracking-[0.45em] text-[#8f7446]">
                  The estate
                </p>

                <p className="mt-5 font-display text-3xl font-light leading-tight md:text-4xl">
                  A house with
                  <br />
                  a memory.
                </p>

                <p className="mt-6 text-xs leading-6 text-[#182017]/55">
                  Time has become part of the architecture.
                  Weathered timber, mature trees and quiet
                  corners give the estate its unmistakable
                  sense of permanence.
                </p>
              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — A SENSE OF PLACE
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-36 md:px-16 md:py-56">

        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-16 md:grid-cols-[0.65fr_1.35fr]">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.3,
              }}
            >
              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                03 / A sense of place
              </p>

              <div className="mt-8 h-px w-14 bg-[#c5a46d]" />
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
              <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.82] tracking-[-0.045em] md:text-[9rem]">
                The mountain
                <br />

                <span className="italic text-white/35">
                  changes everything.
                </span>
              </h2>

              <p className="mt-12 max-w-xl text-sm leading-8 text-white/40">
                There is something different about staying
                beneath a mountain. The air changes. The
                mornings arrive differently. And the landscape
                becomes part of the rhythm of every day.
              </p>
            </motion.div>

          </div>


          {/* Mount Meru image */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 1.03,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 1.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative mt-28 h-[70vh] min-h-[520px] overflow-hidden md:mt-40"
          >
            <img
              src="/images/about/mount-meru.jpg"
              alt="Mount Meru from the lodge estate"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#d6bb85]">
                Our setting
              </p>

              <p className="mt-3 font-display text-3xl font-light md:text-5xl">
                Beneath Mount Meru.
              </p>

            </div>

          </motion.div>


          {/* Location facts */}

          <div className="mt-20 grid border-y border-white/10 md:grid-cols-4">

            {[
              ["01", "Mount Meru"],
              ["02", "Usa River"],
              ["03", "Northern Tanzania"],
              ["04", "Garden Estate"],
            ].map(([number, label]) => (
              <div
                key={number}
                className="border-b border-white/10 px-5 py-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <p className="text-[8px] tracking-[0.4em] text-[#c5a46d]">
                  {number}
                </p>

                <p className="mt-6 font-display text-2xl font-light text-white/80">
                  {label}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          04 — THE PEOPLE
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-36 md:px-16 md:py-52">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-20 md:grid-cols-[1.15fr_0.85fr] md:items-end">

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
                  04 / The people
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <h2 className="mt-12 max-w-5xl font-display text-6xl font-light leading-[0.82] tracking-[-0.045em] md:text-[8rem]">
                  Places are
                  <br />

                  <span className="italic text-[#777a6c]">
                    remembered
                  </span>

                  <br />

                  for how
                  <br />

                  they make you feel.
                </h2>
              </motion.div>


              <motion.p
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
                className="max-w-md text-sm leading-8 text-[#182017]/55"
              >
                The heart of an estate is never simply
                its architecture. It is the people who
                care for it, the small gestures, the quiet
                attention and the feeling of being genuinely
                welcomed.
              </motion.p>

            </div>


            {/* People image */}

            <div className="relative mt-28 md:mt-40">

              <motion.div
                initial={{
                  clipPath: "inset(10% 0% 10% 0%)",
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
                  duration: 1.4,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="ml-auto h-[70vh] w-full overflow-hidden md:w-[78%]"
              >
                <motion.img
                  whileHover={{ scale: 1.035 }}
                  transition={{ duration: 1.3 }}
                  src="/images/about/people.jpg"
                  alt="Hospitality at Mount Meru Game Lodge"
                  className="h-full w-full object-cover"
                />
              </motion.div>


              <div className="absolute left-0 top-10 hidden md:block">
                <p className="font-display text-[7rem] font-light leading-none text-[#182017]/10">
                  04
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          05 — THE INVITATION
      ===================================================== */}

      <section className="relative min-h-[90vh] overflow-hidden bg-[#080b08]">

        <motion.div
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{
            once: true,
            amount: 0.1,
          }}
          transition={{
            duration: 2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-0"
        >
          <img
            src="/images/about/garden-path.jpg"
            alt="Garden path at Mount Meru Game Lodge"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080b08] via-black/10 to-[#080b08]/20" />


        <div className="relative z-10 flex min-h-[90vh] items-end px-6 py-20 md:px-16 md:py-28">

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
                05 / The invitation
              </p>

              <h2 className="mt-8 max-w-6xl font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">
                Come for
                <br />

                <span className="italic text-white/45">
                  the place.
                </span>

                <br />

                Stay for
                <br />

                <span className="text-[#d6bb85]">
                  the feeling.
                </span>
              </h2>


              <div className="mt-12 flex flex-col gap-5 sm:flex-row">

                <Link
                  to="/rooms"
                  className="group inline-flex w-fit items-center gap-5 border border-[#c5a46d] px-7 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
                >
                  Discover the residences

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                    className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>


                <Link
                  to="/dining"
                  className="group inline-flex w-fit items-center gap-4 px-4 py-5 text-[8px] uppercase tracking-[0.35em] text-white/45 transition hover:text-white"
                >
                  Discover dining

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                  />
                </Link>

              </div>

            </motion.div>

          </div>

        </div>


        {/* Bottom line */}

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