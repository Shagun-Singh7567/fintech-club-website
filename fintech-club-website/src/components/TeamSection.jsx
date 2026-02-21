import teamData from "../data/teamData.json";

export default function TeamSection() {
  return (
    <section className="bg-black py-24 px-6 text-white">
      <div className="max-w-6xl mx-auto space-y-20">

        {/* Leadership */}
        <div className="bg-zinc-900/80 backdrop-blur-md border border-cyan-900 rounded-2xl p-12 shadow-xl text-center space-y-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-cyan-400">
            Leadership
          </h2>

          <div className="grid md:grid-cols-2 gap-12 text-center">
            <div className="bg-black/70 border border-cyan-700 rounded-xl p-8">
              <h3 className="text-xl font-semibold">
                {teamData.leadership.president.name}
              </h3>
              <p className="text-cyan-400 mt-2">President</p>
            </div>

            <div className="bg-black/70 border border-cyan-700 rounded-xl p-8">
              <h3 className="text-xl font-semibold">
                {teamData.leadership.vicePresident.name}
              </h3>
              <p className="text-cyan-400 mt-2">Vice President</p>
            </div>
          </div>
        </div>

        {/* Teams */}
        {teamData.teams.map((team, index) => (
          <div
            key={index}
            className="bg-zinc-900/80 backdrop-blur-md border border-cyan-900 rounded-2xl p-12 shadow-xl text-center space-y-8"
          >
            <h2 className="text-2xl font-bold mb-10 text-center text-cyan-400">
              {team.teamName}
            </h2>

            <div className="grid md:grid-cols-3 gap-10">

              {team.leads.length > 0 && (
                <div className="bg-black/70 border border-cyan-700 rounded-xl p-8">
                  <h4 className="text-cyan-400 mb-4 font-semibold">Lead</h4>
                  <div className="space-y-2 text-gray-200">
                    {team.leads.map((member, i) => (
                      <p key={i}>{member.name}</p>
                    ))}
                  </div>
                </div>
              )}

              {team.coLeads.length > 0 && (
                <div className="bg-black/70 border border-cyan-700 rounded-xl p-8">
                  <h4 className="text-cyan-400 mb-4 font-semibold">Co-Lead</h4>
                  <div className="space-y-2 text-gray-200">
                    {team.coLeads.map((member, i) => (
                      <p key={i}>{member.name}</p>
                    ))}
                  </div>
                </div>
              )}

              {team.coreMembers.length > 0 && (
                <div className="bg-black/70 border border-cyan-700 rounded-xl p-8">
                  <h4 className="text-cyan-400 mb-4 font-semibold">
                    Core Members
                  </h4>
                  <div className="space-y-2 text-gray-200">
                    {team.coreMembers.map((member, i) => (
                      <p key={i}>{member.name}</p>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}