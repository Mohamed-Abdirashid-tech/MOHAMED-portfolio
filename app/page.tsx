import Image from "next/image";
import { BarChart3, Bot, BrainCircuit, MessageCircle } from "lucide-react";

const projects = [
  {
    title: "Sales Data Analysis",
    description:
      "Comprehensive analysis of sales data to identify trends and performance metrics.",
    link: "https://github.com/Mohamed-Abdirashid-tech/sales_data_analysis-project",
  },
  {
    title: "Global E-commerce BI",
    description:
      "Business Intelligence project focusing on global e-commerce performance and customer insights.",
    link: "https://github.com/Mohamed-Abdirashid-tech/Global_E-commerce_BI_project",
  },
  {
    title: "Coffee Sales Analysis",
    description:
      "Detailed analysis of coffee sales to optimize inventory and sales strategies.",
    link: "https://github.com/Mohamed-Abdirashid-tech/coffee-sales-analysis-project",
  },
  {
    title: "COVID-19 Analysis (R)",
    description:
      "Statistical analysis of COVID-19 data using R for data visualization and modeling.",
    link: "https://github.com/Mohamed-Abdirashid-tech/covid19-data-analysis-r",
  },
  {
    title: "Adidas Sales Analysis",
    description:
      "Data-driven analysis of Adidas sales performance across different markets.",
    link: "https://github.com/Mohamed-Abdirashid-tech/adidas_sales_analysis_project",
  },
];

const services = [
  {
    title: "Data Analysis",
    icon: <BarChart3 className="w-8 h-8 text-blue-400" />,
    description:
      "Transforming raw data into actionable insights through rigorous cleaning, EDA, and statistical modeling.",
  },
  {
    title: "Business Intelligence",
    icon: <BrainCircuit className="w-8 h-8 text-blue-400" />,
    description:
      "Building interactive dashboards and reporting systems that empower data-driven strategic decisions.",
  },
  {
    title: "AI Automation",
    icon: <Bot className="w-8 h-8 text-blue-400" />,
    description:
      "Developing intelligent AI agents and automated workflows to streamline and scale business operations.",
  },
];

const skillPills = [
  "Python",
  "R",
  "Pandas",
  "Data Visualization",
  "Excel",
  "Power BI",
];

const dataSkills = [
  { name: "Python", level: "Experienced" },
  { name: "R", level: "Experienced" },
  { name: "Excel", level: "Experienced" },
  { name: "Power BI", level: "Experienced" },
  { name: "Tableau", level: "Experienced" },
  { name: "SPSS", level: "Intermediate" },
  { name: "Git", level: "Experienced" },
  { name: "GitHub", level: "Experienced" },
  { name: "SQL", level: "Experience" },
];

const devSkills = [
  { name: "React", level: "Intermediate" },
  { name: "Next.js", level: "Intermediate" },
];

const sectionClass =
  "snap-section min-h-full h-full flex flex-col justify-center px-4 py-8 md:py-12 overflow-y-auto";

export default function HomePage() {
  return (
    <>
      <section id="home" className={sectionClass}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 max-w-4xl mx-auto w-full">
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              Hi, I&apos;m Mohamed👋
            </h1>
            <h2 className="text-xl md:text-2xl text-blue-400 font-medium">
              Data Analyst | BI Analyst | AI automation developer
            </h2>
            <p className="text-slate-400 max-w-2xl text-base md:text-lg">
              I transform raw datasets into clear, actionable narratives through
              deep analytical expertise. By leveraging Python and statistical
              rigor, I uncover hidden patterns that drive precision in
              decision-making. I design advanced Business Intelligence dashboards
              that turn complex organizational metrics into visual clarity.
            </p>
          </div>

          <div className="flex-shrink-0">
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl">
              <Image
                src="/profile.png"
                alt="Mohamed Abdirashid"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className={sectionClass}>
        <div className="max-w-4xl mx-auto w-full space-y-8 md:space-y-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              My Skills
            </h2>
            <p className="text-slate-400 text-base md:text-lg max-w-2xl">
              I am passionate about transforming raw, complex data into meaningful
              insights and building intelligent, automated workflows that
              streamline business operations.
            </p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-3 text-sm">
            {skillPills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-1.5 bg-slate-800/50 border border-slate-700 text-slate-300 rounded-full hover:border-blue-500 hover:text-blue-400 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="p-6 border border-slate-700 rounded-2xl bg-slate-800/20">
              <h3 className="text-lg font-semibold text-white mb-6">
                Data Analysis &amp; BI
              </h3>
              <div className="space-y-4">
                {dataSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex justify-between items-center"
                  >
                    <span className="text-slate-300 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      {skill.name}
                    </span>
                    <span className="text-blue-400 text-sm font-medium">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border border-slate-700 rounded-2xl bg-slate-800/20">
              <h3 className="text-lg font-semibold text-white mb-6">
                Web Development
              </h3>
              <div className="space-y-4">
                {devSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex justify-between items-center"
                  >
                    <span className="text-slate-300 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      {skill.name}
                    </span>
                    <span className="text-blue-400 text-sm font-medium">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className={sectionClass}>
        <div className="max-w-5xl mx-auto w-full">
          <div className="mb-8 md:mb-10 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              My Projects
            </h2>
            <p className="text-slate-400 text-base md:text-lg max-w-2xl">
              Welcome to my project showcase. I specialize in transforming raw
              datasets into actionable business intelligence.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 md:p-6 border border-slate-700 rounded-xl bg-slate-800/30 hover:border-blue-500 hover:bg-slate-800/50 transition-all group"
              >
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-white group-hover:text-blue-400">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm">{project.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className={sectionClass}>
        <div className="max-w-5xl mx-auto w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 md:mb-12 text-center">
            My Services
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="p-6 border border-slate-700 rounded-2xl bg-slate-800/20 hover:border-blue-500 transition-all"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={sectionClass}>
        <div className="max-w-xl mx-auto w-full">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Do you want to get in touch?{" "}
              <span className="text-blue-500">?</span>
            </h2>
            <p className="text-slate-400">
              I&apos;m always open to discussing new projects or opportunities.
            </p>
          </div>

          <form
            action="https://formspree.io/f/xjgqkkpz"
            method="POST"
            className="space-y-5 md:space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Enter your full name"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter your email address"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                rows={4}
                placeholder="What would you like to discuss?"
                className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
            >
              Send
            </button>
          </form>
        </div>
      </section>

      <a
        href="https://wa.me/252612606763"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat with me"
        className="fixed bottom-6 right-4 sm:right-6 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-xl hover:bg-[#128C7E] transition-all z-50 font-medium"
      >
        <MessageCircle size={24} />
        <span className="hidden sm:inline">Chat with me</span>
      </a>
    </>
  );
}
