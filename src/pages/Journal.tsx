import { motion } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

const stories = [
  {
    number: "01",
    category: "The Estate",
    title: "Where the mountain meets the garden",
    excerpt:
      "There is a particular kind of quiet beneath Mount Meru. It begins in the gardens and stretches towards the mountain beyond.",
    image: "/images/journal/mountain-garden.jpg",
    slug: "mountain-meets-garden",
    featured: true,
  },
  {
    number: "02",
    category: "Wild",
    title: "A morning in the garden",
    excerpt:
      "Before the day begins, the estate belongs to birdsong, soft light and the movement of the trees.",
    image: "/images/journal/morning-garden.jpg",
    slug: "morning-in-the-garden",
    featured: false,
  },
  {
    number: "03",
    category: "Tanzania",
    title: "The landscapes beyond Arusha",
    excerpt:
      "Northern Tanzania is a landscape of extraordinary contrast, from forest and mountain to open plains.",
    image: "/images/journal/northern-tanzania.jpg",
    slug: "landscapes-beyond-arusha",
    featured: false,
  },
  {
    number: "04",
    category: "At the Lodge",
    title: "The art of slowing down",
    excerpt:
      "Some places ask you to keep moving. Others remind you that there is nowhere else you need to be.",
    image: "/images/journal/slowing-down.jpg",
    slug: "the-art-of-slowing-down",
    featured: false,
  },
  {
    number: "05",
    category: "The Table",
    title: "From garden to table",
    excerpt:
      "Good food begins with good ingredients, and at the lodge the garden is never far from the table.",
    image: "/images/journal/garden-to-table.jpg",
    slug: "garden-to-table",
    featured: false,
  },
  {
    number: "06",
    category: "Wild",
    title: "Reading the landscape",
    excerpt:
      "Look long enough and the landscape begins to tell you where you are.",
    image: "/images/journal/reading-landscape.jpg",
    slug: "reading-the-landscape",
    featured: false,
  },
]

const categories = [
  "All stories",
  "The Estate",
  "Wild",
  "Tanzania",
  "At the Lodge",
  "The Table",
]

export default function Journal() {
  return (
    <main className="overflow-hidden bg-[#10150f] text-[#f3efe6]">

      {/* =====================================================
          01 — ARRIVAL
      ===================================================== */}

      <section className="relative min-h-screen overflow-hidden">

        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-[-7%]"
        >

          <img
            src="/images/journal/journal-hero.jpg"
            alt="Mount Meru Game Lodge"
            className="h-full w-full object-cover"
          />

        </motion.div>

        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-[#10150f]" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />


        {/* Coordinates */}

        <div className="absolute left-6 top-32 z-10 md:left-12">

          <p className="text-[8px] uppercase tracking-[0.45em] text-white/55">
            03°22′ S
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/35">
            36°51′ E
          </p>

        </div>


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

            <h1 className="font-display text-[20vw] font-light leading-[0.72] tracking-[-0.07em] md:text-[13rem]">
              Journal
            </h1>

            <p className="mx-auto mt-8 max-w-lg font-display text-xl font-light italic text-white/60 md:text-3xl">
              Stories from a place worth remembering.
            </p>

          </motion.div>

        </div>


        {/* Bottom */}

        <div className="absolute bottom-8 left-6 right-6 z-10 md:left-12 md:right-12">

          <div className="flex items-end justify-between">

            <div>

              <p className="text-[8px] uppercase tracking-[0.45em] text-white/45">
                Stories · Places · People
              </p>

              <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/30">
                Northern Tanzania
              </p>

            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.4em] text-white/30 md:block">
              01 / 04
            </p>

          </div>

        </div>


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
                  02 / From the journal
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[190px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  Notes from life beneath Mount Meru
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
                }}
              >

                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.83] tracking-[-0.045em] md:text-[8.5rem]">

                  Small stories.

                  <br />

                  <span className="italic text-[#777a6c]">
                    Big landscapes.
                  </span>

                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  The Journal is a collection of stories, observations
                  and ideas from the estate and the world around it.
                  A closer look at the people, landscapes, food and
                  quiet moments that make a stay at Mount Meru unique.
                </p>

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — CATEGORY NAVIGATION
      ===================================================== */}

      <section className="border-b border-white/10 bg-[#10150f]">

        <div className="mx-auto flex max-w-[1500px] gap-8 overflow-x-auto px-6 py-7 md:px-16">

          {categories.map((category, index) => (

            <button
              key={category}
              type="button"
              className={`shrink-0 text-[8px] uppercase tracking-[0.35em] transition duration-500 ${
                index === 0
                  ? "text-[#d6bb85]"
                  : "text-white/30 hover:text-white/70"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

      </section>


      {/* =====================================================
          04 — FEATURED STORY
      ===================================================== */}

      <section className="px-6 py-32 md:px-16 md:py-48">

        <div className="mx-auto max-w-[1500px]">

          <div className="mb-14 flex items-end justify-between">

            <div>

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                Featured story
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.35em] text-white/25 md:block">
              01 / 06
            </p>

          </div>


          <Link
            to="/journal/mountain-meets-garden"
            className="group grid gap-12 md:grid-cols-[1.4fr_0.6fr] md:items-center"
          >

            {/* Image */}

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
              className="relative overflow-hidden"
            >

              <motion.img
                whileHover={{
                  scale: 1.045,
                }}
                transition={{
                  duration: 1.3,
                }}
                src="/images/journal/mountain-garden.jpg"
                alt="Mount Meru and the lodge gardens"
                className="aspect-[16/10] h-full w-full object-cover"
              />

            </motion.div>


            {/* Story */}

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
                duration: 0.9,
                delay: 0.1,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]">
                01 · The Estate
              </p>

              <h2 className="mt-7 font-display text-5xl font-light leading-[0.85] tracking-[-0.04em] md:text-7xl">
                Where the
                <br />
                mountain meets
                <br />
                <span className="italic text-white/40">
                  the garden.
                </span>
              </h2>

              <p className="mt-8 text-sm leading-7 text-white/40">
                There is a particular kind of quiet beneath Mount Meru.
                It begins in the gardens and stretches towards the
                mountain beyond.
              </p>

              <div className="mt-9 inline-flex items-center gap-4 border-b border-[#c5a46d]/50 pb-3 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85]">

                Read story

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.2}
                  className="transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                />

              </div>

            </motion.div>

          </Link>

        </div>

      </section>


      {/* =====================================================
          05 — STORY GRID
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-32 md:px-16 md:py-48">

          <div className="mx-auto max-w-[1500px]">

            <div className="flex items-end justify-between">

              <div>

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  More from the journal
                </p>

                <div className="mt-7 h-px w-14 bg-[#8f7446]" />

              </div>

              <p className="hidden text-[8px] uppercase tracking-[0.35em] text-[#182017]/30 md:block">
                Six observations
              </p>

            </div>


            <div className="mt-24 grid gap-x-10 gap-y-24 md:grid-cols-2">

              {stories.slice(1).map((story, index) => (

                <motion.article
                  key={story.slug}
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
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.9,
                    delay: index % 2 === 0 ? 0 : 0.08,
                  }}
                >

                  <Link
                    to={`/journal/${story.slug}`}
                    className="group block"
                  >

                    {/* Image */}

                    <div className="relative overflow-hidden">

                      <motion.img
                        whileHover={{
                          scale: 1.045,
                        }}
                        transition={{
                          duration: 1.1,
                        }}
                        src={story.image}
                        alt={story.title}
                        className="aspect-[4/3] h-full w-full object-cover"
                      />

                    </div>


                    {/* Text */}

                    <div className="mt-7">

                      <div className="flex items-center justify-between">

                        <p className="text-[8px] uppercase tracking-[0.4em] text-[#8f7446]">
                          {story.number} · {story.category}
                        </p>

                        <ArrowUpRight
                          size={15}
                          strokeWidth={1}
                          className="text-[#8f7446] transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />

                      </div>

                      <h3 className="mt-5 max-w-xl font-display text-4xl font-light leading-[0.88] tracking-[-0.03em] md:text-5xl">
                        {story.title}
                      </h3>

                      <p className="mt-5 max-w-md text-xs leading-6 text-[#182017]/50">
                        {story.excerpt}
                      </p>

                      <p className="mt-6 text-[8px] uppercase tracking-[0.35em] text-[#8f7446]">
                        Read story
                      </p>

                    </div>

                  </Link>

                </motion.article>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          06 — A NOTE FROM THE ESTATE
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-36 md:px-16 md:py-52">

        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-16 md:grid-cols-[0.45fr_1.55fr]">

            <motion.div
              initial={{
                opacity: 0,
              }}
              whileInView={{
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                A note from the estate
              </p>

              <div className="mt-8 h-px w-14 bg-[#c5a46d]" />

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
              transition={{
                duration: 1,
              }}
            >

              <p className="max-w-5xl font-display text-5xl font-light leading-[0.9] tracking-[-0.035em] md:text-7xl">

                “The best stories are rarely the ones
                <span className="italic text-white/40">
                  {" "}you planned.
                </span>
                ”

              </p>

              <p className="mt-10 max-w-md text-sm leading-7 text-white/35">
                Leave a little room in your day for something
                unexpected. A conversation. A bird in the garden.
                A change in the mountain light.
              </p>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          07 — FINAL INVITATION
      ===================================================== */}

      <section className="relative min-h-[80vh] overflow-hidden bg-[#080b08]">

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
            }}
            src="/images/journal/journal-closing.jpg"
            alt="Mount Meru Game Lodge"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#080b08] via-black/20 to-[#080b08]/20" />

        </div>


        <div className="relative z-10 flex min-h-[80vh] items-end px-6 py-20 md:px-16 md:py-28">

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
              }}
              transition={{
                duration: 1,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.55em] text-[#d6bb85]">
                Mount Meru Game Lodge
              </p>

              <h2 className="mt-8 max-w-6xl font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">

                Come for
                <br />

                <span className="italic text-white/45">
                  the place.
                </span>

                <br />

                Leave with
                <br />

                <span className="text-[#d6bb85]">
                  the story.
                </span>

              </h2>


              <div className="mt-12 flex flex-col gap-5 sm:flex-row">

                <Link
                  to="/rooms"
                  className="group inline-flex w-fit items-center gap-5 border border-[#c5a46d] px-7 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
                >

                  Explore the lodge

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