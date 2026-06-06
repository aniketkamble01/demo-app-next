import Link from 'next/link';


const projects = [
  {
    id: "01",
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "A fully headless commerce solution built with Next.js, focused on lightning-fast performance and clean layout structures.",
  },
  {
    id: "02",
    title: "Minimalist Analytics Dashboard",
    category: "UI/UX Design",
    description: "A high-contrast data visualization interface designed to remove noise and emphasize raw business metrics.",
  },
  {
    id: "03",
    title: "Mobile Banking Application",
    category: "iOS & Android",
    description: "A secure, streamlined banking experience built around utility typography and accessible touch interfaces.",
  },
  {
    id: "04",
    title: "Brand Identity System",
    category: "Graphic Design",
    description: "A complete monochrome branding system engineered for modern tech firms requiring high scalability.",
  },
  {
    id: "05",
    title: "Automated Content CMS",
    category: "Software Architecture",
    description: "An open-source markdown editor and compiler engineered directly for modern edge networks.",
  },
  {
    id: "06",
    title: "AI Search Engine Interface",
    category: "Research & Dev",
    description: "A clean, search-first conversational layout built to process context data without visual distractions.",
  },
];

export default function ExplorePage() {
  return (
    <div className="bg-white text-black">
      {/* Page Header */}
      <div className="max-w-6xl mx-auto px-4 pt-16 pb-12 border-b border-zinc-100">
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Archive</span>
        <h1 className="text-3xl sm:text-4xl font-bold text-black mt-2">
          Explore Projects
        </h1>
        <p className="mt-3 text-sm text-zinc-500 max-w-xl">
          A curated collection of minimalist designs, structural development frameworks, and high-contrast digital experiences.
        </p>
      </div>

      {/* Projects Grid Section */}
      <div className="max-w-6xl mx-auto px-4 py-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div key={project.id} className="group flex flex-col justify-between rounded-lg border border-gray-300 pb-8 p-4">
              <div>
                {/* ID and Category */}
                <div className="flex items-center justify-between text-xs tracking-wider text-zinc-400 font-medium">
                  <span>{project.category}</span>
                  <span>{project.id}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-black mt-4 group-hover:text-zinc-600 transition-colors cursor-pointer">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="mt-6">
                <Link 
                  href="#" 
                  className="text-xs font-bold uppercase tracking-widest text-black hover:text-zinc-500 transition-colors inline-flex items-center gap-1"
                >
                  View Case Study <span>&rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}