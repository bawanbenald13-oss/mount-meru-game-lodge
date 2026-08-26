import { motion } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

const experiences = [
  {
    number: "01",
    title: "Safari",
    subtitle: "Beyond the garden",
    description:
      "Set out into the landscapes of northern Tanzania, where wildlife, open plains and ancient rhythms create experiences that stay with you.",
    image: "/images/experiences/safari.jpg",
    size: "large",
  },
  {
    number: "02",
    title: "The Wild",
    subtitle: "Closer to nature",
    description:
      "Follow the quieter paths through the estate and discover a landscape alive with birds, trees, water and unexpected encounters.",
    image: "/images/experiences/nature-walk.jpg",
    size: "small",
  },
  {
    number: "03",
    title: "Wildlife",
    subtitle: "A different perspective",
    description:
      "Northern Tanzania offers some of Africa's most remarkable wildlife experiences, from intimate encounters to vast open landscapes.",
    image: "/images/experiences/wildlife.jpg",
    size: "small",
  },
  {
    number: "04",
    title: "Mount Meru",
    subtitle: "The mountain calls",
    description:
      "With Mount Meru rising above the estate, adventure is never far away. Explore the mountain and the landscapes surrounding it.",
    image: "/images/experiences/mountain-experience.jpg",
    size: "large",
  },
]

const details = [
  ["01", "Safari"],
  ["02", "Nature"],
  ["03", "Wildlife"],
  ["04", "Mount Meru"],
]

export default function Experience() {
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
            src="/images/experiences/experience-hero.jpg"
            alt="Landscape surrounding Mount Meru"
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

        {/* Hero */}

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
              Experience
            </h1>

            <p className="mx-auto mt-8 max-w-xl font-display text-xl font-light italic text-white/60 md:text-3xl">
              Days shaped by the landscape.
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
          02 — INTRODUCTION
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-32 md:px-16 md:py-52">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-20 md:grid-cols-[0.45fr_1.55fr]">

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
                  amount: 0.3,
                }}
                transition={{
                  duration: 1,
                }}
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  02 / The rhythm
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[190px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  A world waiting beyond your door
                </p>

              </motion.div>


              <motion.div
                initial={{
                  opacity: 0,
                  y: 45,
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
                  delay: 0.1,
                }}
              >

                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.83] tracking-[-0.045em] md:text-[8.5rem]">

                  Go further.

                  <br />

                  <span className="italic text-[#777a6c]">
                    Look closer.
                  </span>

                  <br />

                  Stay longer.

                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  Life at Mount Meru is not defined by a schedule.
                  Mornings can begin beneath the mountain, afternoons
                  can disappear into the wild, and evenings return you
                  to the quiet of the estate.
                </p>

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — EXPERIENCE COLLECTION
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-36 md:px-16 md:py-52">

        <div className="mx-auto max-w-[1500px]">

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

            <div>

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                03 / Discover
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

            </div>

            <p className="max-w-md text-sm leading-7 text-white/35">
              From the smallest details of the garden to the
              vast landscapes beyond it, every experience begins
              with a sense of place.
            </p>

          </div>


          {/* Experience grid */}

          <div className="mt-28 space-y-28 md:mt-40 md:space-y-40">

            {experiences.map((experience, index) => {

              const reversed = index % 2 !== 0

              return (
                <article
                  key={experience.number}
                  className="grid gap-12 md:grid-cols-12 md:items-center md:gap-16"
                >

                  {/* IMAGE */}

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
                      amount: 0.15,
                    }}
                    transition={{
                      duration: 1.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group relative overflow-hidden ${
                      experience.size === "large"
                        ? "md:col-span-7"
                        : "md:col-span-5"
                    } ${
                      reversed
                        ? "md:col-start-8"
                        : "md:col-start-1"
                    }`}
                  >

                    <div
                      className={
                        experience.size === "large"
                          ? "aspect-[4/5]"
                          : "aspect-[4/5]"
                      }
                    >

                      <motion.img
                        whileHover={{
                          scale: 1.055,
                        }}
                        transition={{
                          duration: 1.2,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        src={experience.image}
                        alt={experience.title}
                        className="h-full w-full object-cover"
                      />

                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition duration-700 group-hover:opacity-100" />

                    <div className="absolute bottom-7 left-7">

                      <p className="text-[8px] uppercase tracking-[0.45em] text-[#d6bb85]">
                        {experience.number}
                      </p>

                    </div>

                  </motion.div>


                  {/* TEXT */}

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
                      amount: 0.2,
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.12,
                    }}
                    className={`${
                      experience.size === "large"
                        ? "md:col-span-5"
                        : "md:col-span-6"
                    } ${
                      reversed
                        ? "md:col-start-1 md:row-start-1"
                        : ""
                    }`}
                  >

                    <p className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]">
                      {experience.number} · {experience.subtitle}
                    </p>

                    <h3 className="mt-7 font-display text-6xl font-light leading-[0.82] tracking-[-0.04em] md:text-8xl">
                      {experience.title}
                    </h3>

                    <p className="mt-8 max-w-md text-sm leading-7 text-white/40">
                      {experience.description}
                    </p>

                    <Link
                      to="/book"
                      className="group mt-9 inline-flex items-center gap-4 border-b border-[#c5a46d]/50 pb-3 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85]"
                    >

                      Plan this experience

                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.2}
                        className="transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />

                    </Link>

                  </motion.div>

                </article>
              )
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          04 — BEYOND THE ESTATE
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-36 md:px-16 md:py-52">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-16 md:grid-cols-[0.55fr_1.45fr]">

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
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  04 / Beyond the estate
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

              </motion.div>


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
                }}
              >

                <h2 className="font-display text-6xl font-light leading-[0.82] tracking-[-0.045em] md:text-[9rem]">

                  Tanzania is
                  <br />

                  <span className="italic text-[#777a6c]">
                    the experience.
                  </span>

                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  Mount Meru places you within reach of an extraordinary
                  part of Tanzania. Discover Arusha, explore the surrounding
                  landscapes and experience the culture, wildlife and
                  communities that make this region unique.
                </p>

              </motion.div>

            </div>


            {/* Landscape */}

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
              className="mt-28 h-[65vh] min-h-[500px] overflow-hidden md:mt-40"
            >

              <motion.img
                whileHover={{
                  scale: 1.035,
                }}
                transition={{
                  duration: 1.4,
                }}
                src="/images/experiences/arusha.jpg"
                alt="Northern Tanzania landscape"
                className="h-full w-full object-cover"
              />

            </motion.div>


            {/* Experience facts */}

            <div className="mt-20 grid border-y border-[#182017]/15 md:grid-cols-4">

              {details.map(([number, label]) => (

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

          </div>

        </div>

      </section>


      {/* =====================================================
          05 — THE RHYTHM OF A DAY
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-36 md:px-16 md:py-52">

        <div className="mx-auto max-w-[1500px]">

          <div className="max-w-4xl">

            <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
              05 / A day at Mount Meru
            </p>

            <div className="mt-8 h-px w-14 bg-[#c5a46d]" />

            <h2 className="mt-12 font-display text-6xl font-light leading-[0.82] tracking-[-0.045em] md:text-[9rem]">

              No two days
              <br />

              <span className="italic text-white/35">
                need to be alike.
              </span>

            </h2>

          </div>


          <div className="mt-28 grid gap-px bg-white/10 md:mt-40 md:grid-cols-3">

            {[
              {
                time: "Morning",
                title: "First light",
                text: "Wake slowly. Watch the gardens come alive beneath the mountain.",
              },
              {
                time: "Afternoon",
                title: "Go further",
                text: "Head beyond the estate into the landscapes and experiences of northern Tanzania.",
              },
              {
                time: "Evening",
                title: "Return home",
                text: "Come back to the quiet of the lodge as the light disappears behind the landscape.",
              },
            ].map((moment) => (

              <motion.div
                key={moment.time}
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
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="bg-[#10150f] px-7 py-10 md:px-10 md:py-14"
              >

                <p className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]">
                  {moment.time}
                </p>

                <h3 className="mt-7 font-display text-4xl font-light">
                  {moment.title}
                </h3>

                <p className="mt-6 text-sm leading-7 text-white/35">
                  {moment.text}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          06 — INVITATION
      ===================================================== */}

      <section className="relative min-h-[90vh] overflow-hidden bg-[#080b08]">

        <motion.div
          initial={{
            scale: 1.08,
          }}
          whileInView={{
            scale: 1,
          }}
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
            src="/images/experiences/mount-meru.jpg"
            alt="Mount Meru"
            className="h-full w-full object-cover"
          />

        </motion.div>

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080b08] via-black/15 to-[#080b08]/20" />


        <div className="relative z-10 flex min-h-[90vh] items-end px-6 py-20 md:px-16 md:py-28">

          <div className="mx-auto w-full max-w-[1500px]">

            <motion.div
              initial={{
                opacity: 0,
                y: 45,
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
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.55em] text-[#d6bb85]">
                06 / Your journey
              </p>

              <h2 className="mt-8 max-w-6xl font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">

                Come
                <br />

                <span className="italic text-white/45">
                  explore.
                </span>

                <br />

                Stay
                <br />

                <span className="text-[#d6bb85]">
                  a while.
                </span>

              </h2>


              <div className="mt-12 flex flex-col gap-5 sm:flex-row">

                <Link
                  to="/rooms"
                  className="group inline-flex w-fit items-center gap-5 border border-[#c5a46d] px-7 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
                >

                  Explore residences

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                    className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </Link>


                <Link
                  to="/book"
                  className="group inline-flex w-fit items-center gap-4 px-4 py-5 text-[8px] uppercase tracking-[0.35em] text-white/45 transition hover:text-white"
                >

                  Plan your stay

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                  />

                </Link>

              </div>

            </motion.div>

          </div>

        </div>


        {/* Footer line */}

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