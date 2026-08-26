import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const scenes = [
  {
    number: "01",
    title: "The Canopy",
    subtitle: "A garden beneath the trees",
    image: "/images/gardens/canopy.jpg",
  },
  {
    number: "02",
    title: "Wild Things",
    subtitle: "Life moves quietly around you",
    image: "/images/gardens/wildlife.jpg",
  },
  {
    number: "03",
    title: "The Garden",
    subtitle: "A world of colour and texture",
    image: "/images/gardens/garden.jpg",
  },
  {
    number: "04",
    title: "Quiet Water",
    subtitle: "Stillness at the edge of the estate",
    image: "/images/gardens/water.jpg",
  },
]

export default function GardensExperience() {
  return (
    <section className="relative overflow-hidden bg-[#e9e3d6] text-[#182017]">

      {/* =====================================================
          INTRO
      ===================================================== */}

      <div className="px-6 pb-24 pt-32 md:px-16 md:pb-36 md:pt-48">

        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-14 md:grid-cols-[0.65fr_1.35fr]">

            <div>

              <p className="text-[9px] uppercase tracking-[0.5em] text-[#8f7446]">
                The Gardens
              </p>

              <div className="mt-8 h-px w-14 bg-[#8f7446]" />

              <p className="mt-8 max-w-[220px] text-[10px] leading-5 text-[#182017]/45">
                A living landscape surrounding the
                estate, changing with every hour of
                the day.
              </p>

            </div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-6xl font-light leading-[0.82] tracking-[-0.04em] md:text-[9rem]"
            >
              Where the
              <br />

              <span className="italic text-[#7e806f]">
                wild
              </span>

              <br />

              comes close.
            </motion.h2>

          </div>

        </div>

      </div>


      {/* =====================================================
          CINEMATIC GARDEN CORRIDOR
      ===================================================== */}

      <div className="mx-auto max-w-[1500px] px-6 md:px-16">

        {scenes.map((scene, index) => (

          <div
            key={scene.number}
            className={`relative ${
              index === scenes.length - 1
                ? "pb-40"
                : "pb-32 md:pb-48"
            }`}
          >

            <div
              className={`grid items-center gap-8 md:grid-cols-[0.32fr_1fr_0.32fr] ${
                index % 2 === 1
                  ? "md:grid-flow-dense"
                  : ""
              }`}
            >

              {/* =================================================
                  NUMBER
              ================================================= */}

              <div
                className={`hidden md:block ${
                  index % 2 === 1
                    ? "md:col-start-3"
                    : "md:col-start-1"
                }`}
              >

                <p className="font-display text-[7rem] font-light leading-none text-[#182017]/10">
                  {scene.number}
                </p>

              </div>


              {/* =================================================
                  IMAGE
              ================================================= */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 70,
                  scale: 0.96,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative h-[62vh] min-h-[500px] overflow-hidden ${
                  index % 2 === 1
                    ? "md:col-start-2"
                    : "md:col-start-2"
                }`}
              >

                <motion.img
                  src={scene.image}
                  alt={scene.title}
                  className="h-full w-full object-cover"
                  whileHover={{
                    scale: 1.035,
                  }}
                  transition={{
                    duration: 1.4,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                {/* Image number */}

                <div className="absolute left-6 top-6">

                  <p className="text-[8px] uppercase tracking-[0.45em] text-white/65">
                    {scene.number}
                  </p>

                </div>

              </motion.div>


              {/* =================================================
                  TEXT
              ================================================= */}

              <motion.div
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? 30 : -30,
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
                  delay: 0.15,
                }}
                className={`${
                  index % 2 === 1
                    ? "md:col-start-1 md:row-start-1"
                    : "md:col-start-3"
                }`}
              >

                <p className="text-[8px] uppercase tracking-[0.4em] text-[#8f7446]">
                  {scene.number}
                </p>

                <h3 className="mt-4 font-display text-4xl font-light leading-[0.9] md:text-5xl">
                  {scene.title}
                </h3>

                <div className="mt-6 h-px w-10 bg-[#8f7446]" />

                <p className="mt-5 max-w-[180px] text-[10px] leading-5 text-[#182017]/50">
                  {scene.subtitle}
                </p>

              </motion.div>

            </div>

          </div>

        ))}

      </div>


      {/* =====================================================
          CLOSING STATEMENT
      ===================================================== */}

      <div className="border-t border-[#182017]/15">

        <div className="mx-auto grid max-w-[1500px] gap-12 px-6 py-32 md:grid-cols-[1.2fr_0.8fr] md:px-16 md:py-44">

          <h3 className="font-display text-5xl font-light leading-[0.9] md:text-7xl">

            Not a garden
            <br />

            <span className="italic text-[#7e806f]">
              around the lodge.
            </span>

            <br />

            The lodge is
            <br />

            <span className="italic text-[#7e806f]">
              within the garden.
            </span>

          </h3>


          <div className="flex flex-col justify-end">

            <p className="max-w-md text-sm leading-7 text-[#182017]/50">
              Every path, tree, pool of water and hidden
              corner becomes part of the experience.
              Nothing here needs to be rushed.
            </p>

            <a
              href="/experiences"
              data-cursor
              className="mt-8 inline-flex w-fit items-center gap-3 text-[9px] uppercase tracking-[0.35em] text-[#8f7446]"
            >
              Explore the estate

              <ArrowUpRight
                size={14}
                strokeWidth={1.4}
              />
            </a>

          </div>

        </div>

      </div>


      {/* Section marker */}

      <div className="border-t border-[#182017]/15 px-6 py-6 md:px-16">

        <div className="mx-auto flex max-w-[1500px] justify-between">

          <p className="text-[8px] uppercase tracking-[0.4em] text-[#182017]/35">
            The Gardens
          </p>

          <p className="text-[8px] uppercase tracking-[0.4em] text-[#182017]/35">
            04 / 10
          </p>

        </div>

      </div>

    </section>
  )
}