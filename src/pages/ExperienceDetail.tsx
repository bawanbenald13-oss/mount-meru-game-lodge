import { motion } from "framer-motion"
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
} from "lucide-react"
import { Link, useParams } from "react-router-dom"

type Experience = {
  name: string
  category: string
  description: string
  hero: string
  secondary: string
  number: string
  duration: string
  setting: string
  idealFor: string
  story: string
  highlights: string[]
}

const experiences: Record<string, Experience> = {
  safari: {
    name: "Safari",
    category: "Beyond the estate",
    description:
      "Set out into the landscapes of northern Tanzania, where wildlife, open plains and ancient rhythms create experiences that stay with you.",
    hero: "/images/experiences/safari.jpg",
    secondary: "/images/experiences/wildlife.jpg",
    number: "01",
    duration: "Full day",
    setting: "Northern Tanzania",
    idealFor: "Wildlife & adventure",
    story:
      "There is something different about seeing Tanzania from the open road. The landscape stretches ahead, the mountain disappears behind you and the rhythm of the wild begins to take over. Safari days are about giving yourself time to look, listen and let the landscape reveal itself.",
    highlights: [
      "Wildlife viewing",
      "Northern Tanzania landscapes",
      "Private or guided excursions",
      "Photography opportunities",
      "Full-day adventures",
      "Flexible itineraries",
    ],
  },

  wildlife: {
    name: "Wildlife",
    category: "Closer to nature",
    description:
      "Discover the remarkable wildlife and living landscapes that surround Mount Meru and the wider northern Tanzania region.",
    hero: "/images/experiences/wildlife.jpg",
    secondary: "/images/experiences/safari.jpg",
    number: "02",
    duration: "Half or full day",
    setting: "Northern Tanzania",
    idealFor: "Nature & wildlife",
    story:
      "The wild is never quite the same twice. From distant movement across open land to the smaller life hidden within the landscape, northern Tanzania rewards patience. These experiences are designed around observation rather than rushing from one moment to the next.",
    highlights: [
      "Wildlife encounters",
      "Natural landscapes",
      "Birdlife",
      "Photography",
      "Guided exploration",
      "Flexible timing",
    ],
  },

  "mount-meru": {
    name: "Mount Meru",
    category: "The mountain",
    description:
      "With Mount Meru rising above the estate, adventure is never far away. Discover the landscapes and experiences surrounding one of Tanzania's great mountains.",
    hero: "/images/experiences/mount-meru.jpg",
    secondary: "/images/experiences/mountain-experience.jpg",
    number: "03",
    duration: "Day experience",
    setting: "Mount Meru",
    idealFor: "Adventure & exploration",
    story:
      "Mount Meru changes the character of everything around it. Its presence shapes the horizon, the weather and the landscape. Whether you come to explore its lower slopes or simply experience the mountain from a different perspective, it creates a deeper connection with this part of Tanzania.",
    highlights: [
      "Mount Meru landscapes",
      "Guided exploration",
      "Mountain views",
      "Nature encounters",
      "Photography",
      "Adventure experiences",
    ],
  },

  "nature-walk": {
    name: "Nature Walk",
    category: "Within the estate",
    description:
      "Follow the quieter paths through the gardens and discover a landscape alive with birds, trees, water and unexpected encounters.",
    hero: "/images/experiences/nature-walk.jpg",
    secondary: "/images/experiences/experience-hero.jpg",
    number: "04",
    duration: "1–3 hours",
    setting: "The estate",
    idealFor: "Slow exploration",
    story:
      "Not every experience needs to take you far from the lodge. Sometimes the most rewarding moments are found along the paths that begin just outside your room. Walk beneath mature trees, listen to the birds and allow the estate to unfold at its own pace.",
    highlights: [
      "Guided nature walks",
      "Estate gardens",
      "Birdlife",
      "Photography",
      "Botanical discovery",
      "Slow exploration",
    ],
  },
}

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
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function ExperienceDetail() {
  const { experienceSlug } = useParams()

  const experience =
    experiences[experienceSlug ?? "safari"] ??
    experiences.safari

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
            duration: 2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-[-6%]"
        >
          <img
            src={experience.hero}
            alt={experience.name}
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#10150f] via-transparent to-black/25" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />


        {/* Back */}

        <div className="absolute left-6 top-28 z-20 md:left-16">

          <Link
            to="/experiences"
            className="group inline-flex items-center gap-3 text-[8px] uppercase tracking-[0.35em] text-white/50 transition duration-500 hover:text-white"
          >

            <ArrowLeft
              size={13}
              strokeWidth={1.2}
              className="transition duration-500 group-hover:-translate-x-1"
            />

            All experiences

          </Link>

        </div>


        {/* Hero content */}

        <div className="relative z-10 flex min-h-screen items-end px-6 pb-20 md:px-16 md:pb-28">

          <div className="mx-auto w-full max-w-[1500px]">

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
            >

              <p className="text-[8px] uppercase tracking-[0.55em] text-[#d6bb85]">
                {experience.number} · {experience.category}
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

              <h1 className="mt-8 max-w-6xl font-display text-7xl font-light leading-[0.78] tracking-[-0.05em] md:text-[11rem]">
                {experience.name}
              </h1>

              <p className="mt-9 max-w-lg text-sm leading-7 text-white/55">
                {experience.description}
              </p>

            </motion.div>


            {/* Metadata */}

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">

              <div>
                <p className="text-[7px] uppercase tracking-[0.4em] text-white/30">
                  Duration
                </p>

                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-white/65">
                  {experience.duration}
                </p>
              </div>

              <div>
                <p className="text-[7px] uppercase tracking-[0.4em] text-white/30">
                  Setting
                </p>

                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-white/65">
                  {experience.setting}
                </p>
              </div>

              <div>
                <p className="text-[7px] uppercase tracking-[0.4em] text-white/30">
                  Ideal for
                </p>

                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-white/65">
                  {experience.idealFor}
                </p>
              </div>

            </div>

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
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >

          <ArrowDown
            size={16}
            strokeWidth={1}
            className="text-[#c5a46d]"
          />

        </motion.div>

      </section>


      {/* =====================================================
          02 — STORY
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
                  amount: 0.25,
                }}
              >

                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  The experience
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[190px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  An invitation to slow down and look closer
                </p>

              </motion.div>


              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
              >

                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.83] tracking-[-0.045em] md:text-[8.5rem]">

                  Let the
                  <br />

                  <span className="italic text-[#777a6c]">
                    landscape
                  </span>

                  <br />

                  lead.

                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  {experience.story}
                </p>

              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — CINEMATIC IMAGE
      ===================================================== */}

      <section className="px-6 py-20 md:px-16 md:py-32">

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
          className="mx-auto max-w-[1500px] overflow-hidden"
        >

          <motion.img
            whileHover={{
              scale: 1.035,
            }}
            transition={{
              duration: 1.5,
            }}
            src={experience.secondary}
            alt={`${experience.name} experience`}
            className="aspect-[16/9] h-full w-full object-cover"
          />

        </motion.div>

      </section>


      {/* =====================================================
          04 — HIGHLIGHTS
      ===================================================== */}

      <section className="px-6 py-32 md:px-16 md:py-48">

        <div className="mx-auto max-w-[1500px]">

          <div className="grid gap-20 md:grid-cols-[0.55fr_1.45fr]">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                The details
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />

            </motion.div>


            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
            >

              <h2 className="font-display text-5xl font-light leading-[0.85] tracking-[-0.04em] md:text-8xl">

                Designed around
                <br />

                <span className="italic text-white/40">
                  the moment.
                </span>

              </h2>


              <div className="mt-14 border-t border-white/10">

                {experience.highlights.map((highlight, index) => (

                  <div
                    key={highlight}
                    className="flex items-center justify-between border-b border-white/10 py-6"
                  >

                    <div className="flex items-center gap-5">

                      <span className="text-[8px] tracking-[0.35em] text-[#c5a46d]">
                        0{index + 1}
                      </span>

                      <span className="text-[9px] uppercase tracking-[0.28em] text-white/50">
                        {highlight}
                      </span>

                    </div>

                    <Check
                      size={13}
                      strokeWidth={1}
                      className="text-[#c5a46d]"
                    />

                  </div>

                ))}

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          05 — EXPERIENCE NOTE
      ===================================================== */}

      <section className="bg-[#e9e3d6] text-[#182017]">

        <div className="px-6 py-32 md:px-16 md:py-48">

          <div className="mx-auto max-w-[1500px]">

            <div className="grid gap-16 md:grid-cols-3">

              <div>

                <p className="text-[8px] uppercase tracking-[0.45em] text-[#8f7446]">
                  01
                </p>

                <h3 className="mt-6 font-display text-3xl font-light">
                  Your pace
                </h3>

                <p className="mt-5 text-xs leading-6 text-[#182017]/50">
                  The day can be shaped around you.
                  Take your time and let the experience
                  unfold naturally.
                </p>

              </div>


              <div>

                <p className="text-[8px] uppercase tracking-[0.45em] text-[#8f7446]">
                  02
                </p>

                <h3 className="mt-6 font-display text-3xl font-light">
                  Your perspective
                </h3>

                <p className="mt-5 text-xs leading-6 text-[#182017]/50">
                  Every journey looks different. Leave
                  room for the unexpected moments that
                  make a day memorable.
                </p>

              </div>


              <div>

                <p className="text-[8px] uppercase tracking-[0.45em] text-[#8f7446]">
                  03
                </p>

                <h3 className="mt-6 font-display text-3xl font-light">
                  Your story
                </h3>

                <p className="mt-5 text-xs leading-6 text-[#182017]/50">
                  Come back with photographs, memories
                  and stories that belong entirely to you.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          06 — FINAL INVITATION
      ===================================================== */}

      <section className="relative min-h-[85vh] overflow-hidden bg-[#080b08]">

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
              amount: 0.1,
            }}
            transition={{
              duration: 2,
            }}
            src={experience.hero}
            alt={experience.name}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#080b08] via-black/20 to-[#080b08]/20" />

        </div>


        <div className="relative z-10 flex min-h-[85vh] items-end px-6 py-20 md:px-16 md:py-28">

          <div className="mx-auto w-full max-w-[1500px]">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
              }}
            >

              <p className="text-[8px] uppercase tracking-[0.55em] text-[#d6bb85]">
                Mount Meru Game Lodge
              </p>

              <h2 className="mt-8 max-w-6xl font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">

                Go
                <br />

                <span className="italic text-white/45">
                  further.
                </span>

                <br />

                Stay
                <br />

                <span className="text-[#d6bb85]">
                  longer.
                </span>

              </h2>


              <div className="mt-12 flex flex-col gap-5 sm:flex-row">

                <Link
                  to="/book"
                  className="group inline-flex w-fit items-center gap-5 border border-[#c5a46d] px-7 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
                >

                  Plan this experience

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                    className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </Link>


                <Link
                  to="/experiences"
                  className="group inline-flex w-fit items-center gap-4 px-4 py-5 text-[8px] uppercase tracking-[0.35em] text-white/45 transition hover:text-white"
                >

                  Back to experiences

                  <ArrowLeft
                    size={14}
                    strokeWidth={1.2}
                    className="transition duration-500 group-hover:-translate-x-1"
                  />

                </Link>

              </div>

            </motion.div>

          </div>

        </div>


        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 px-6 py-6 md:px-12">

          <div className="mx-auto flex max-w-[1500px] items-center justify-between">

            <p className="text-[8px] uppercase tracking-[0.4em] text-white/25">
              {experience.name}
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