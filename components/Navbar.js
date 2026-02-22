import Link from 'next/link';
import { Home, Search, BookOpen, Share2, CheckCircle } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-4xl">
      <div className="glass px-6 py-4 rounded-full flex justify-between items-center">
        <Link href="/" className="text-purple-dark font-bold text-xl flex items-center gap-2">
          <span className="bg-purple text-white p-1 rounded-lg">TM</span>
          <span className="hidden sm:inline">TimeManager</span>
        </Link>
        <div className="flex gap-4 md:gap-8">
          <NavLink href="/" icon={<Home size={20} />} label="Home" />
          <NavLink href="/discovery" icon={<Search size={20} />} label="Discovery" />
          <NavLink href="/capture" icon={<BookOpen size={20} />} label="Capture" />
          <NavLink href="/sharing" icon={<Share2 size={20} />} label="Sharing" />
          <NavLink href="/application" icon={<CheckCircle size={20} />} label="Apply" />
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ href, icon, label }) => (
  <Link href={href} className="group flex flex-col items-center gap-1 text-gray-600 hover:text-purple transition-colors">
    <div className="group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <span className="text-[10px] uppercase tracking-wider font-semibold hidden md:block">{label}</span>
  </Link>
);

export default Navbar;
