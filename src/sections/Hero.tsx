import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#10150f]">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/hero-lodge.jpg"
          alt="Mount Meru Game Lodge"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#10150f]" />
      </div>

      {/* Navigation */}
      <nav className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-6 md:px-12">

        <div>
          <p className="font-display text-2xl tracking-wide">
            Mount Meru
          </p>

          <p className="text-[8px] uppercase tracking-[0.45em] text-white/60">
            Game Lodge
          </p>
        </div>

        <div className="hidden items-center gap-10 md:flex">
          <a href="#lodge" className="text-xs uppercase tracking-[0.25em] text-white/80 transition hover:text-[#c5a46d]">
            The Lodge
          </a>

          <a href="#stay" className="text-xs uppercase tracking-[0.25em] text-white/80 transition hover:text-[#c5a46d]">
            Stay
          </a>

          <a href="#dining" className="text-xs uppercase tracking-[0.25em] text-white/80 transition hover:text-[#c5a46d]">
            Dining
          </a>

          <a href="#experiences" className="text-xs uppercase tracking-[0.25em] text-white/80 transition hover:text-[#c5a46d]">
            Experiences
          </a>
        </div>

        <button className="border border-white/40 px-5 py-3 text-[10px] uppercase tracking-[0.3em] transition hover:border-[#c5a46d] hover:text-[#c5a46d]">
          Book Your Stay
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >

          <p className="mb-6 text-[10px] uppercase tracking-[0.6em] text-[#d2b47b] md:text-xs">
            Usa River · Northern Tanzania
          </p>

          <h1 className="font-display text-7xl font-light leading-[0.8] tracking-tight md:text-[10rem]">
            The Wild
          </h1>

          <p className="mt-5 font-display text-4xl italic font-light text-white/80 md:text-6xl">
            at home.
          </p>

          <div className="mx-auto mt-10 h-px w-16 bg-[#c5a46d]/70" />

          <p className="mx-auto mt-6 max-w-md text-xs leading-6 tracking-wide text-white/70">
            A timeless lodge surrounded by gardens, wildlife
            and the quiet beauty of Mount Meru.
          </p>

          <a
            href="#lodge"
            className="mt-9 inline-block border border-white/40 px-7 py-4 text-[10px] uppercase tracking-[0.35em] transition hover:border-[#c5a46d] hover:bg-[#c5a46d] hover:text-[#10150f]"
          >
            Explore the Lodge
          </a>

        </motion.div>

      </div>

      {/* Bottom Location */}
      <div className="absolute bottom-7 left-6 z-10 hidden md:block">
        <p className="text-[9px] uppercase tracking-[0.4em] text-white/50">
          Mount Meru · 4° south
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[8px] uppercase tracking-[0.4em] text-white/50">
            Scroll
          </span>

          <div className="h-10 w-px bg-white/30" />
        </div>
      </div>

    </section>
  )
}