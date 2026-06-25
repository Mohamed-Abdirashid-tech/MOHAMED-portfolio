import Link from "next/link";

const projects = [
  {
    title: "Sales Data Analysis",
    description: "Comprehensive analysis of sales data to identify trends and performance metrics.",
    link: "https://github.com/Mohamed-Abdirashid-tech/sales_data-analysis-project"
  },
  {
    title: "Global E-commerce BI",
    description: "Business Intelligence project focusing on global e-commerce performance and customer insights.",
    link: "https://github.com/Mohamed-Abdirashid-tech/Global_E-commerce_BI_project"
  },
  {
    title: "Coffee Sales Analysis",
    description: "Detailed analysis of coffee sales to optimize inventory and sales strategies.",
    link: "https://github.com/Mohamed-Abdirashid-tech/coffee-sales-analysis-project"
  },
  {
    title: "COVID-19 Analysis (R)",
    description: "Statistical analysis of COVID-19 data using R for data visualization and modeling.",
    link: "https://github.com/Mohamed-Abdirashid-tech/covid19-data-analysis-r"
  },
  {
    title: "Adidas Sales Analysis",
    description: "Data-driven analysis of Adidas sales performance across different markets.",
    link: "https://github.com/Mohamed-Abdirashid-tech/adidas_sales_analysis_project"
  }
];

export default function ProjectsPage() {
  return (
    <section className="max-w-5xl mx-auto py-12 px-6">
      {/* Description Section */}
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-bold text-white mb-4">My Projects</h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          Welcome to my project showcase. I specialize in transforming raw datasets into 
          actionable business intelligence. Below are some of my key data analysis and 
          BI projects, demonstrating my technical proficiency in Python, R, and visualization tools.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 border border-slate-700 rounded-xl bg-slate-800/30 hover:border-blue-500 hover:bg-slate-800/50 transition-all group"
          >
            <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-blue-400">
              {project.title}
            </h3>
            <p className="text-slate-400 text-sm">
              {project.description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}