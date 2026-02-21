import TerminalHero from "../components/TerminalHero";
import StockScrollBackground from "../components/StockScrollBackground";
export default function Hero() {
  return (
    <>
      <StockScrollBackground />
      <section className="bg-black text-white min-h-screen flex items-center justify-center px-8">
        <div className="max-w-4xl text-center space-y-6">
          <h1 className="text-5xl font-bold">
            <span className="text-white drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]">
              Fintech Club, VIT Bhopal</span>
          </h1>

          <p className="text-gray-400">
            Where technology meets finance. Join the future of financial innovation at our university's premier FinTech community.
          </p>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 transition rounded-md shadow-[0_0_15px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_rgba(59,130,246,0.9)]">
            Join Us
          </button>

          <div className="relative z-10 w-full mt-10 flex justify-center">
            <div className="w-full max-w-xl">
              <TerminalHero />
            </div>
          </div>

        </div>


      </section>
    </>
  );
}
