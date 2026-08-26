import { motion } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

type GalleryImage = {
  number: string
  category: string
  title: string
  image: string
}

const galleryImages: GalleryImage[] = [
  {
    number: "01",
    category: "The Estate",
    title: "The house beneath Meru",
    image: "/images/gallery/estate-house.jpg",
  },
  {
    number: "02",
    category: "The Gardens",
    title: "Life in the green",
    image: "/images/gallery/estate-garden.jpg",
  },
  {
    number: "03",
    category: "The Estate",
    title: "Still water",
    image: "/images/gallery/estate-water.jpg",
  },
  {
    number: "04",
    category: "The Mountain",
    title: "A mountain always present",
    image: "/images/gallery/meru-landscape.jpg",
  },
  {
    number: "05",
    category: "Morning",
    title: "Before the day begins",
    image: "/images/gallery/morning-light.jpg",
  },
  {
    number: "06",
    category: "The Lodge",
    title: "Details of a house",
    image: "/images/gallery/lodge-detail.jpg",
  },
  {
    number: "07",
    category: "The Gardens",
    title: "A closer look",
    image: "/images/gallery/garden-detail.jpg",
  },
  {
    number: "08",
    category: "Wild",
    title: "Life among the trees",
    image: "/images/gallery/wildlife.jpg",
  },
  {
    number: "09",
    category: "Northern Tanzania",
    title: "Into the landscape",
    image: "/images/gallery/safari-landscape.jpg",
  },
  {
    number: "10",
    category: "Golden Hour",
    title: "The estate at last light",
    image: "/images/gallery/sunset-estate.jpg",
  },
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
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

function GalleryMeta({
  item,
}: {
  item: GalleryImage
}) {
  return (
    <div>
      <p className="text-[8px] uppercase tracking-[0.45em] text-[#c5a46d]">
        {item.number} · {item.category}
      </p>

      <h3 className="mt-3 font-display text-3xl font-light leading-[0.9] md:text-4xl">
        {item.title}
      </h3>
    </div>
  )
}

function ImageFrame({
  item,
  aspect = "aspect-[16/9]",
  overlay = false,
}: {
  item: GalleryImage
  aspect?: string
  overlay?: boolean
}) {
  return (
    <div className="group relative overflow-hidden">
      <motion.img
        variants={imageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
        whileHover={{
          scale: 1.035,
        }}
        transition={{
          duration: 1.3,
          ease: [0.16, 1, 0.3, 1],
        }}
        src={item.image}
        alt={item.title}
        loading="lazy"
        className={`h-full w-full object-cover ${aspect}`}
      />

      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
      )}

      {overlay && (
        <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between md:bottom-10 md:left-10 md:right-10">
          <GalleryMeta item={item} />

          <ArrowUpRight
            size={20}
            strokeWidth={1}
            className="mb-1 shrink-0 text-[#d6bb85] transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>
      )}
    </div>
  )
}

export default function Gallery() {
  return (
    <main className="overflow-hidden bg-[#10150f] text-[#f3efe6]">

      {/* =====================================================
          01 — GALLERY ARRIVAL
      ===================================================== */}

      <section className="relative min-h-screen overflow-hidden">

        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-[-5%]"
        >
          <img
            src="/images/gallery/gallery-hero.jpg"
            alt="Mount Meru Game Lodge"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#10150f]" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

        {/* Coordinates */}

        <div className="absolute left-6 top-32 z-10 md:left-12">
          <p className="text-[8px] uppercase tracking-[0.45em] text-white/55">
            03°22′ S
          </p>

          <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/35">
            36°51′ E
          </p>
        </div>

        {/* Hero */}

        <div className="relative z-10 flex min-h-screen items-center justify-center px-6">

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
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-center"
          >
            <p className="mb-7 text-[8px] uppercase tracking-[0.6em] text-[#d6bb85]">
              Mount Meru Game Lodge
            </p>

            <h1 className="font-display text-[20vw] font-light leading-[0.7] tracking-[-0.07em] md:text-[13rem]">
              Gallery
            </h1>

            <p className="mx-auto mt-9 max-w-xl font-display text-xl font-light italic text-white/60 md:text-3xl">
              A collection of moments from the estate.
            </p>
          </motion.div>

        </div>

        {/* Bottom information */}

        <div className="absolute bottom-8 left-6 right-6 z-10 md:left-12 md:right-12">

          <div className="flex items-end justify-between">

            <div>
              <p className="text-[8px] uppercase tracking-[0.45em] text-white/45">
                The visual archive
              </p>

              <p className="mt-2 text-[8px] uppercase tracking-[0.45em] text-white/30">
                Usa River · Northern Tanzania
              </p>
            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.4em] text-white/30 md:block">
              10 frames
            </p>

          </div>

        </div>

        {/* Scroll cue */}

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
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
              >
                <p className="text-[8px] uppercase tracking-[0.5em] text-[#8f7446]">
                  02 / The archive
                </p>

                <div className="mt-8 h-px w-14 bg-[#8f7446]" />

                <p className="mt-8 max-w-[190px] text-[10px] uppercase leading-5 tracking-[0.25em] text-[#182017]/40">
                  The house, the gardens and the landscape beyond.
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
                <h2 className="max-w-6xl font-display text-6xl font-light leading-[0.82] tracking-[-0.045em] md:text-[8.5rem]">
                  See the place.
                  <br />
                  <span className="italic text-[#777a6c]">
                    Feel the atmosphere.
                  </span>
                </h2>

                <p className="mt-12 max-w-xl text-sm leading-8 text-[#182017]/55">
                  Some places are difficult to describe with words.
                  These are the moments that speak for themselves —
                  the light through the trees, the mountain beyond
                  the garden and the quiet details of life at the estate.
                </p>
              </motion.div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          03 — IMAGE ARCHIVE
      ===================================================== */}

      <section className="bg-[#10150f] px-6 py-32 md:px-16 md:py-48">

        <div className="mx-auto max-w-[1500px]">

          {/* Heading */}

          <div className="mb-24 flex items-end justify-between">

            <div>
              <p className="text-[8px] uppercase tracking-[0.5em] text-[#c5a46d]">
                03 / The collection
              </p>

              <div className="mt-7 h-px w-14 bg-[#c5a46d]" />
            </div>

            <p className="hidden text-[8px] uppercase tracking-[0.4em] text-white/25 md:block">
              10 frames
            </p>

          </div>


          {/* =================================================
              01 — HERO FRAME
          ================================================= */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
          >
            <ImageFrame
              item={galleryImages[0]}
              aspect="aspect-[16/9]"
              overlay
            />
          </motion.div>


          {/* =================================================
              02 + 03
          ================================================= */}

          <div className="mt-24 grid gap-10 md:grid-cols-2 md:items-start">

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.15,
              }}
              className="md:mt-28"
            >
              <ImageFrame
                item={galleryImages[1]}
                aspect="aspect-[4/5]"
              />

              <div className="mt-6">
                <GalleryMeta item={galleryImages[1]} />
              </div>
            </motion.div>


            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.15,
              }}
            >
              <ImageFrame
                item={galleryImages[2]}
                aspect="aspect-[4/5]"
              />

              <div className="mt-6">
                <GalleryMeta item={galleryImages[2]} />
              </div>
            </motion.div>

          </div>


          {/* =================================================
              04 — MOUNTAIN
          ================================================= */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-32 md:mt-48"
          >
            <ImageFrame
              item={galleryImages[3]}
              aspect="aspect-[21/9]"
              overlay
            />
          </motion.div>


          {/* =================================================
              05 + 06 + 07
          ================================================= */}

          <div className="mt-24 grid gap-10 md:grid-cols-12 md:items-start">

            {/* 05 */}

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.15,
              }}
              className="md:col-span-5"
            >
              <ImageFrame
                item={galleryImages[4]}
                aspect="aspect-[3/4]"
              />

              <div className="mt-6">
                <GalleryMeta item={galleryImages[4]} />
              </div>
            </motion.div>


            {/* 06 + 07 */}

            <div className="md:col-span-7 md:pt-28">

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
              >
                <ImageFrame
                  item={galleryImages[5]}
                  aspect="aspect-[16/10]"
                />

                <div className="mt-6">
                  <GalleryMeta item={galleryImages[5]} />
                </div>
              </motion.div>


              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                className="mt-20"
              >
                <ImageFrame
                  item={galleryImages[6]}
                  aspect="aspect-[16/10]"
                />

                <div className="mt-6">
                  <GalleryMeta item={galleryImages[6]} />
                </div>
              </motion.div>

            </div>

          </div>


          {/* =================================================
              08 — WILDLIFE
          ================================================= */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-32 md:mt-48"
          >
            <ImageFrame
              item={galleryImages[7]}
              aspect="aspect-[16/9]"
              overlay
            />
          </motion.div>


          {/* =================================================
              09 — SAFARI LANDSCAPE
          ================================================= */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-40 md:mt-64"
          >

            <div className="grid gap-10 md:grid-cols-[0.4fr_1.6fr] md:items-end">

              <div>
                <GalleryMeta item={galleryImages[8]} />

                <p className="mt-6 max-w-xs text-xs leading-6 text-white/35">
                  Beyond the estate, Northern Tanzania opens into
                  a landscape shaped by distance, wildlife and sky.
                </p>
              </div>

              <div className="overflow-hidden">
                <ImageFrame
                  item={galleryImages[8]}
                  aspect="aspect-[16/9]"
                />
              </div>

            </div>

          </motion.div>


          {/* =================================================
              10 — SUNSET
          ================================================= */}

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-40 md:mt-64"
          >

            <div className="grid gap-10 md:grid-cols-[1.35fr_0.65fr] md:items-center">

              <div>
                <ImageFrame
                  item={galleryImages[9]}
                  aspect="aspect-[4/5]"
                />
              </div>

              <div className="md:pl-10">

                <GalleryMeta item={galleryImages[9]} />

                <p className="mt-8 max-w-sm text-sm leading-7 text-white/35">
                  As the day leaves the estate, the gardens
                  change character once again.
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          04 — CLOSING IMAGE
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
          }}
          transition={{
            duration: 2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-0"
        >
          <img
            src="/images/gallery/gallery-closing.jpg"
            alt="Mount Meru Game Lodge at dusk"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080b08] via-black/20 to-[#080b08]/20" />

        <div className="relative z-10 flex min-h-[90vh] items-end px-6 py-20 md:px-16 md:py-28">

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
                The final frame
              </p>

              <h2 className="mt-8 max-w-6xl font-display text-6xl font-light leading-[0.8] tracking-[-0.045em] md:text-[10rem]">
                Some places
                <br />
                <span className="italic text-white/45">
                  stay with you.
                </span>
              </h2>

              <Link
                to="/journal"
                className="group mt-12 inline-flex items-center gap-5 border border-[#c5a46d] px-7 py-5 text-[8px] uppercase tracking-[0.35em] text-[#d6bb85] transition duration-500 hover:bg-[#c5a46d] hover:text-[#10150f]"
              >
                Read the journal

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.2}
                  className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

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