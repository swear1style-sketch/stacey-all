import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SocialMediaIcons from "./SocialMediaIcons";

const navItems = [
  { label: "About", path: "/about-stacey-soans" },
  { label: "Human Resources", path: "/human-resources" },
  { label: "Golf", path: "/professional-golf" },
  { label: "Author", path: "/author-publishing" },
  { label: "Modelling", path: "/professional-modelling" },
  { label: "Publications", path: "/publications-press" },
  { label: "Archive", path: "/media-archive" },
  { label: "Contact", path: "/contact" },
  { label: "Legal", path: "/legal" },
];

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#121210]/95 backdrop-blur-md border-b border-white/10 text-white shadow-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        
        {/* Pill Box Brand Mark */}
        <Link to="/" className="shrink-0">
          <div className="border border-white/30 px-3.5 sm:px-5 py-1.5 backdrop-blur-md bg-white/5 rounded-sm hover:border-[#f97316] transition-colors">
            <span className="font-serif text-sm sm:text-base lg:text-lg tracking-[0.2em] text-white font-bold uppercase">
              STACEY SOANS
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative text-xs xl:text-[13px] font-serif tracking-wider uppercase transition-colors duration-300 group py-1 ${
                  isActive ? "text-[#f97316] font-bold" : "text-white/85 hover:text-[#f97316]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-[#f97316] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Top Right: Social Media Icons & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
          {/* Subtle separator on desktop */}
          <div className="hidden xl:block h-4 w-px bg-white/20 mr-1" />

          {/* Social Media Icons in Top Right */}
          <SocialMediaIcons
            className="flex items-center gap-1.5 sm:gap-2.5"
            iconClassName="w-4 h-4 text-white/80 hover:text-[#f97316]"
          />

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden p-2 text-white hover:text-[#f97316] transition-colors border border-white/20 rounded-sm bg-white/5 ml-1"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-[#121210]/98 backdrop-blur-xl border-t border-white/10 px-6 py-5 space-y-3 text-white shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <p className="text-[10px] tracking-[0.25em] text-[#f97316] uppercase font-serif">
                Digital Encyclopedia &amp; Media Archive
              </p>
            </div>

            <div className="py-1 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2 text-xs uppercase tracking-wider font-serif ${
                    location.pathname === item.path ? "text-[#f97316] font-bold" : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Social Icons Inside Mobile Menu Drawer */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-[10px] tracking-[0.2em] text-stone-400 uppercase font-serif mb-2.5">
                Official Profiles
              </p>
              <SocialMediaIcons
                className="flex items-center gap-4 py-1"
                iconClassName="w-4 h-4 text-white/90 hover:text-[#f97316]"
                showLabels={true}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
