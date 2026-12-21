import { useCallback, useMemo, useState } from "react";
import About from "./components/About";
import Advantages from "./components/Advantages";
import Calculator from "./components/Calculator";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Prices from "./components/Prices";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Reviews from "./components/Reviews";
import Technologies from "./components/Technologies";
import { useActiveSection } from "./hooks/useActiveSection";
import { SECTION_IDS } from "./data/site";
import { calculate, DEFAULT_CALC, type CalcInput } from "./lib/pricing";

export default function App() {
  const activeId = useActiveSection(SECTION_IDS);
  const [calc, setCalc] = useState<CalcInput>(DEFAULT_CALC);
  const result = useMemo(() => calculate(calc), [calc]);

  /* Переход из карточки проекта в калькулятор с заранее выбранными параметрами. */
  const applyPreset = useCallback((preset: CalcInput) => {
    setCalc(preset);
    requestAnimationFrame(() => {
      document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <div className="min-h-screen bg-paper font-body text-graphite">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-graphite focus:px-4 focus:py-3 focus:text-paper"
      >
        Перейти к содержимому
      </a>
      <Header activeId={activeId} />
      <main id="main">
        <Hero />
        <Advantages />
        <Projects onPreset={applyPreset} />
        <Technologies />
        <Gallery />
        <Process />
        <About />
        <Prices />
        <Calculator value={calc} result={result} onChange={setCalc} />
        <Reviews />
        <Contact calc={calc} result={result} />
      </main>
      <Footer />
    </div>
  );
}
