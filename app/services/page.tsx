import { BarChart3, Bot, BrainCircuit } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Data Analysis",
      icon: <BarChart3 className="w-8 h-8 text-blue-400" />,
      description: "Transforming raw data into actionable insights through rigorous cleaning, EDA, and statistical modeling."
    },
    {
      title: "Business Intelligence",
      icon: <BrainCircuit className="w-8 h-8 text-blue-400" />,
      description: "Building interactive dashboards and reporting systems that empower data-driven strategic decisions."
    },
    {
      title: "AI Automation",
      icon: <Bot className="w-8 h-8 text-blue-400" />,
      description: "Developing intelligent AI agents and automated workflows to streamline and scale business operations."
    }
  ];

  return (
    <section className="py-12 px-6 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-12 text-center">My Services</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div key={index} className="p-6 border border-slate-700 rounded-2xl bg-slate-800/20 hover:border-blue-500 transition-all">
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
            <p className="text-slate-400 text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}