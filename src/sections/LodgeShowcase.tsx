import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const spaces = [
  {
    number: "01",
    title: "The Main House",
    description:
      "A house with history, surrounded by the gardens that have shaped the character of Mount Meru.",
    image: "/images/lodge/main-house.jpg",
  },
  {
    number: "02",
    title: "The Gardens",
    description:
      "A lush world of mature trees, tropical plants, birds and wildlife.",
    image: "/images/lodge/gardens.jpg",
  },
  {
    number: "03",
    title: "The Dam",
    description:
      "Water, wildlife and quiet moments beneath the northern Tanzanian sky.",
    image: "/images/lodge/dam.jpg",
  },
  {
    number: "04",
    title: "The Riverdeck",
    description:
      "An intimate riverside setting beneath towering trees and extraordinary plant life.",
    image: "/images/lodge/riverdeck.jpg",
  },
]

export default function LodgeShowcase() {
  return (
    <section
      id="lodge"
      className="bg-[#10150f] px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Header */}
        <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:items-end">

          <div>
            <p className="text-[9px] uppercase tracking-[0.45em] text-[#c5a46d]">
              The Lodge
            </p>

            <div className="mt-7 h-px w-14 bg-[#c5a46d]" />
          </div>

          <div>
            <h2 className="font-display text-6xl font-light leading-[0.85] md:text-8xl">
              A place
              <br />
              <span className="italic text-white/65">
                to linger.
              </span>
            </h2>

            <p className="mt-8 max-w-lg text-sm leading-7 text-white/50">
              Step inside a timeless garden estate where history,
              nature and hospitality exist at their own pace.
            </p>
          </div>

        </div>


        {/* Featured image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="group relative mt-20 h-[65vh] min-h-[500px] overflow-hidden"
        >

          <motion.img
            src="/images/lodge/main-house.jpg"
            alt="The Main House at Mount Meru Game Lodge"
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.035 }}
            transition={{ duration: 1.2 }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 flex flex-col justify-between gap-8 p-7 md:flex-row md:items-end md:p-12">

            <div>
              <p className="text-[9px] uppercase tracking-[0.4em] text-[#d6bb85]">
                01 · Heritage
              </p>

              <h3 className="mt-3 font-display text-5xl font-light md:text-7xl">
                The Main House
              </h3>
            </div>

            <a
              href="/lodge"
              data-cursor
              className="group/link flex w-fit items-center gap-4 border border-white/40 px-6 py-4 text-[9px] uppercase tracking-[0.3em] transition hover:border-[#c5a46d] hover:bg-[#c5a46d] hover:text-[#10150f]"
            >
              Explore the lodge
              <ArrowUpRight
                size={15}
                strokeWidth={1.4}
                className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
              />
            </a>

          </div>

        </motion.div>


        {/* Spaces grid */}
        <div className="mt-4 grid gap-4 md:grid-cols-4">

          {spaces.map((space, index) => (

            <motion.a
              key={space.number}
              href="/lodge"
              data-cursor
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
              }}
              className="group relative h-[380px] overflow-hidden"
            >

              <img
                src={space.image}
                alt={space.title}
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6">

                <div className="flex items-end justify-between gap-4">

                  <div>
                    <p className="text-[8px] uppercase tracking-[0.35em] text-[#c5a46d]">
                      {space.number}
                    </p>

                    <h3 className="mt-2 font-display text-3xl font-light">
                      {space.title}
                    </h3>
                  </div>

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.2}
                    className="mb-1 text-white/70 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </div>

                <p className="mt-3 max-w-[250px] text-[11px] leading-5 text-white/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {space.description}
                </p>

              </div>

            </motion.a>

          ))}

        </div>

      </div>
    </section>
  )
}