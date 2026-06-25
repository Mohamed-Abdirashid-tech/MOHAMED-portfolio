export default function AboutPage() {
  const dataSkills = [
    { name: "Python", level: "Experienced" },
    { name: "R", level: "Experienced" },
    { name: "Excel", level: "Experienced" },
    { name: "Power BI", level: "Experienced" },
    { name: "Tableau", level: "Experienced" },
    { name: "SPSS", level: "Intermediate" },
    { name: "Git", level: "Experienced" },
    { name: "GitHub", level: "Experienced" },
    { name: "SQL", level: "Experience"}
  ];

  const devSkills = [
    { name: "React", level: "Intermediate" },
    { name: "Next.js", level: "Intermediate" },
  ];

  return (
    <section className="max-w-4xl mx-auto py-12 px-6">
      {/* Qaybta hordhaca */}
      <div className="mb-16">
        <h1 className="text-4xl font-bold text-white mb-6">About Me 👨‍💻</h1>
        <p className="text-lg text-slate-400 leading-relaxed">
          I am a Data & BI Analyst, Business & Financial Analyst, and AI Automation Developer. 
          I am passionate about transforming raw, complex data into meaningful insights 
          and building intelligent, automated workflows that streamline business operations.
        </p>
      </div>

      {/* Qaybta 'What I do' */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-white mb-8">What I Do</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            "Data Cleaning & Preprocessing",
            "Exploratory Data Analysis (EDA)",
            "Data Visualization (Python & R)",
            "Business Intelligence Reporting"
          ].map((item) => (
            <div key={item} className="p-4 border border-slate-700 rounded-lg bg-slate-800/30">
              <span className="text-blue-400 mr-2">✓</span> {item}
            </div>
          ))}
        </div>
      </div>

      {/* Qaybta 'My Technical Skills' ee cusub */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-white mb-8 text-center">My Technical Skills</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Data & BI Skills */}
          <div className="p-6 border border-slate-700 rounded-2xl bg-slate-800/20">
            <h3 className="text-lg font-semibold text-white mb-6">Data Analysis & BI</h3>
            <div className="space-y-4">
              {dataSkills.map((skill) => (
                <div key={skill.name} className="flex justify-between items-center">
                  <span className="text-slate-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    {skill.name}
                  </span>
                  <span className="text-blue-400 text-sm font-medium">{skill.level}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Web Development Skills */}
          <div className="p-6 border border-slate-700 rounded-2xl bg-slate-800/20">
            <h3 className="text-lg font-semibold text-white mb-6">Web Development</h3>
            <div className="space-y-4">
              {devSkills.map((skill) => (
                <div key={skill.name} className="flex justify-between items-center">
                  <span className="text-slate-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    {skill.name}
                  </span>
                  <span className="text-blue-400 text-sm font-medium">{skill.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}