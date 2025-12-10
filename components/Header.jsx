export default function Header(){return (
  <header className="sticky top-0 z-40 bg-bg/50 backdrop-blur-sm border-b border-white/5">
    <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <div className="text-white font-semibold">SHESHATHIRI D</div>
      <div className="flex items-center gap-3">
        <a href="/Sheshathiri_Resume.pdf" className="px-3 py-1 border border-white/10 rounded-md text-sm">Download Resume</a>
        <a href="#projects" className="px-3 py-1 rounded-md text-sm bg-neon text-black">View Projects</a>
      </div>
    </div>
  </header>
)}