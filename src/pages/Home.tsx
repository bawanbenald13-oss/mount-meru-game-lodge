import ArrivalHero from "../sections/ArrivalHero"
import EstateIntro from "../sections/EstateIntro"
import HeritageTimeline from "../sections/HeritageTimeline"
import StayPreview from "../sections/StayPreview"
import WildFinale from "../sections/WildFinale"

export default function Home() {
  return (
    <main className="bg-[#10150f] text-[#f3efe6]">

      {/* 01 — ARRIVAL */}
      <ArrivalHero />

      {/* 02 — THE ESTATE */}
      <EstateIntro />

      {/* 03 — HERITAGE */}
      <HeritageTimeline />

      {/* 04 — THE STAY */}
      <StayPreview />

      {/* 05 — THE WILD */}
      <WildFinale />

    </main>
  )
}