import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"

const wildlife = [
  {
    number: "01",
    title: "Birdlife",
    description:
      "Listen to the gardens wake beneath a canopy alive with birdsong.",
    image: "/images/wild/birds.jpg",
  },
  {
    number: "02",
    title: "Wild Encounters",
    description:
      "The boundaries between garden and wilderness are wonderfully thin.",
    image: "/images/wild/wildlife.jpg",
  },
  {
    number: "03",
    title: "The Dam",
    description:
      "A quiet gathering place for wildlife and a beautiful corner of the estate.",
    image: "/images/wild/dam.jpg",
  },
  {
    number: "04",
    title: "After Dark",
    description:
      "As daylight fades, another side of the estate begins to emerge.",
    image: "/images/wild/night.jpg",
  },
]

export default function WildExperience() {
  const [active, setActive] = useState(0)

  const current = wildlife[active]

  return (
    <section className="relative overflow-hidden bg-[#080b08] text-[#f3efe6]">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mx-auto max-w-[1500px] px-6 pb-20 pt-32 md:px-16 md:pb-28 md:pt-44">

        <div className="flex items-start justify-between">

          <div>
            <p className="text-[9px] uppercase tracking-[0.5em] text-[#d6bb85]">
              The Wild
            </p>

            <div className="mt-7 h-px w-14 bg-[#c5a46d]" />
          </div>

          <p className="text-[8px] uppercase tracking-[0.4em] text-white/30">
            05 / 10
          </p>

        </div>

      </div>


      {/* =====================================================
          MAIN EXPERIENCE
      ===================================================== */}

      <div className="mx-auto grid max-w-[1500px] gap-12 px-6 pb-32 md:grid-cols-[1.35fr_0.65fr] md:gap-20 md:px-16 md:pb-48">

        {/* =================================================
            IMAGE
        ================================================= */}

        <div className="relative order-1">

          <div className="relative h-[65vh] min-h-[520px] overflow-hidden">

            <AnimatePresence mode="wait">

              <motion.img
                key={current.image}
                src={current.image}
                alt={current.title}
                initial={{
                  opacity: 0,
                  scale: 1.04,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />

            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Image label */}

            <div className="absolute bottom-7 left-7">

              <p className="text-[8px] uppercase tracking-[0.45em] text-white/55">
                {current.number}
              </p>

              <motion.p
                key={current.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-2 font-display text-3xl font-light text-white md:text-4xl"
              >
                {current.title}
              </motion.p>

            </div>

          </div>

          {/* Decorative frame */}

          <div className="pointer-events-none absolute -bottom-4 -right-4 -z-0 h-32 w-32 border-b border-r border-[#c5a46d]/40" />

        </div>


        {/* =================================================
            TEXT + NAVIGATION
        ================================================= */}

        <div className="order-2 flex flex-col justify-center">

          <motion.div
            key={current.number}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <p className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]">
              0{active + 1} / 04
            </p>

            <h2 className="mt-6 font-display text-6xl font-light leading-[0.82] tracking-[-0.035em] md:text-8xl">

              The wild
              <br />

              is never
              <br />

              <span className="italic text-white/45">
                far.
              </span>

            </h2>

            <p className="mt-8 max-w-sm text-xs leading-6 text-white/45">
              {current.description}
            </p>

          </motion.div>


          {/* Navigation */}

          <div className="mt-14 border-t border-white/15">

            {wildlife.map((item, index) => {

              const isActive = active === index

              return (
                <button
                  key={item.number}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className="group relative flex w-full items-center justify-between border-b border-white/15 py-5 text-left"
                >

                  {/* Active line */}

                  <motion.div
                    initial={false}
                    animate={{
                      scaleX: isActive ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute bottom-0 left-0 h-px w-full origin-left bg-[#c5a46d]"
                  />

                  <div className="flex items-center gap-5">

                    <span
                      className={`text-[8px] tracking-[0.3em] transition ${
                        isActive
                          ? "text-[#c5a46d]"
                          : "text-white/25"
                      }`}
                    >
                      {item.number}
                    </span>

                    <span
                      className={`font-display text-2xl font-light transition md:text-3xl ${
                        isActive
                          ? "translate-x-1 text-white"
                          : "text-white/35"
                      }`}
                    >
                      {item.title}
                    </span>

                  </div>

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.2}
                    className={`transition duration-500 ${
                      isActive
                        ? "translate-x-0 opacity-100 text-[#c5a46d]"
                        : "-translate-x-2 opacity-0"
                    }`}
                  />

                </button>
              )
            })}

          </div>

        </div>

      </div>


      {/* =====================================================
          CLOSING STATEMENT
      ===================================================== */}

      <div className="border-t border-white/10">

        <div className="mx-auto grid max-w-[1500px] gap-12 px-6 py-32 md:grid-cols-[1.2fr_0.8fr] md:px-16 md:py-44">

          <h3 className="font-display text-5xl font-light leading-[0.9] md:text-7xl">

            Not a garden
            <br />

            <span className="italic text-white/35">
              around the lodge.
            </span>

            <br />

            The lodge is
            <br />

            <span className="italic text-white/35">
              within the garden.
            </span>

          </h3>

          <div className="flex flex-col justify-end">

            <p className="max-w-md text-sm leading-7 text-white/40">
              Every path, tree, pool of water and hidden
              corner becomes part of the experience.
              Nothing here needs to be rushed.
            </p>

            <a
              href="/experiences"
              className="mt-8 inline-flex w-fit items-center gap-3 text-[9px] uppercase tracking-[0.35em] text-[#c5a46d]"
            >
              Discover experiences

              <ArrowUpRight
                size={14}
                strokeWidth={1.4}
              />
            </a>

          </div>

        </div>

      </div>


      {/* =====================================================
          FOOTER MARKER
      ===================================================== */}

      <div className="border-t border-white/10 px-6 py-6 md:px-16">

        <div className="mx-auto flex max-w-[1500px] justify-between">

          <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
            Wildlife · Gardens · Mount Meru
          </p>

          <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
            05 / 10
          </p>

        </div>

      </div>

    </section>
  )
}