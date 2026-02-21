export default function TerminalHero() {
    return (
        <div className="w-full max-w-4xl mx-auto bg-[#0d1117] border border-white/10 rounded-xl shadow-2xl overflow-hidden">

            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#1e1e1e] border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-xs text-gray-400 font-mono">
                    fintech@club:~$
                </span>
            </div>

            {/* Terminal Body */}
            <div className="px-6 py-8 font-mono text-green-400 text-sm sm:text-base leading-relaxed">

                <pre className="font-mono leading-tight tracking-wide">
                    <span className="text-yellow-400 -ml-20">def()</span>

                    {"\n"}
                    <span className="text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.9)] text-4xl">
                        {"{"}
                    </span>
                    <span className="text-white text-4xl font-bold">
                        ₹
                    </span>
                    <span className="text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.9)] text-4xl">
                        {"}"}
                    </span>

                    {"\n"}
                    <span className="text-purple-400 ml-20">
                        exit()
                    </span>
                </pre>
                <p className="text-gray-400 mt-6">
                    &gt; Fintech Club, VIT Bhopal
                </p>

                <p className="text-gray-500 mt-2">
                    &gt; Innovate. Invest. Inspire.
                </p>

            </div>

        </div>
    );
}