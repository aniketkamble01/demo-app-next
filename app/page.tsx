import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white text-black">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-4 pt-24 pb-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-black">
          Simple. Clean. Minimalistic.
        </h1>
        <p className="mt-6 text-base text-zinc-500 max-w-xl mx-auto leading-relaxed">
          A high-contrast design focused entirely on typography and structure. No unnecessary colors, no distractions.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-4">
          <Link href="/explore" className="bg-black hover:bg-zinc-800 text-white font-medium px-5 py-2.5 rounded-md text-sm transition-colors">
            Explore Project
          </Link>
          <a href="#" className="text-sm font-medium border border-zinc-200 hover:border-black text-black px-5 py-2.5 rounded-md transition-colors">
            Learn More
          </a>
        </div>
      </div>

      {/* Grid Section */}
      <div className="max-w-6xl mx-auto px-4 py-16 border-t border-zinc-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Card 1 */}
          <div className="border border-gray-200 rounded-lg shadow p-4 ">
            <div className="text-xs font-bold uppercase tracking-widest text-zinc-400">01 / Layout</div>
            <h3 className="text-lg font-semibold text-black">Pure Typography</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Using hierarchy and clean spacing instead of heavy colored backgrounds to separate elements.
            </p>
          </div>

          {/* Card 2 */}
          <div className="border border-gray-200 rounded-lg shadow p-4 ">
            <div className="text-xs font-bold uppercase tracking-widest text-zinc-400">02 / Color</div>
            <h3 className="text-lg font-semibold text-black">Monochrome Palette</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Built strictly using black, white, and balanced shades of gray for a premium look.
            </p>
          </div>

          {/* Card 3 */}
          <div className="border border-gray-200 rounded-lg shadow p-4 ">
            <div className="text-xs font-bold uppercase tracking-widest text-zinc-400">03 / Code</div>
            <h3 className="text-lg font-semibold text-black">Lightweight Components</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Structured natively in Next.js using utility classes from Tailwind CSS v4.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

