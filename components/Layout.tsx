import React, { useState, useEffect } from "react";
import { Router, useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  User as UserIcon,
  LogOut,
  Settings,
  Moon,
  Sun,
  ShieldCheck,
} from "lucide-react";
import { ViewState, User, Theme } from "../types";
import { COMPANY_INFO } from "../constants";

interface HeaderProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  theme: Theme;
  onToggleTheme: () => void;
  user: User | null;
  onLogout: () => void;
  dict: any;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onChangeView,
  theme,
  onToggleTheme,
  user,
  onLogout,
  dict,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks: { label: string; path: string }[] = [
    { label: dict.nav.home, path: "/" },
    { label: dict.nav.catalog, path: "/catalog" },
    { label: dict.nav.contact, path: "/contact" },
  ];

  const handleUserIconClick = () => {
    if (user) {
      navigate("/admin");
    } else {
      navigate("/login");
    }
  };

  const getHeaderBg = () => {
    if (scrolled) {
      return "bg-white/95 dark:bg-black/95 backdrop-blur-md py-2 shadow-md border-b border-gray-100 dark:border-gold-500/10";
    }
    return "bg-transparent py-6";
  };

  const getTextColor = (isActive: boolean) => {
    if (isActive) return "text-gold-600 dark:text-gold-500";
    if (scrolled)
      return "text-gray-600 hover:text-navy-950 dark:text-stone-300 dark:hover:text-white";
    return "text-stone-300 hover:text-white";
  };

  const getIconColor = () => {
    if (scrolled)
      return "text-gray-600 hover:text-gold-500 dark:text-stone-300 dark:hover:text-gold-400";
    return "text-stone-300 hover:text-gold-400";
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 ${getHeaderBg()}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => navigate("/")}
          >
            <div
              className={`relative overflow-hidden rounded-full border border-gold-500/30 p-0.5 transition-all duration-500 ${scrolled ? "h-8 w-8 sm:h-10 sm:w-10 mr-2" : "h-10 w-10 sm:h-14 sm:w-14 mr-2 sm:mr-3"}`}
            >
              <img
                alt="Sharamand Foi Logo"
                className="h-full w-full object-cover rounded-full"
                src="/sharmand-logo.jpg"
              />
            </div>
            <div>
              <h1
                className={`font-serif font-bold text-gold-500 tracking-wider uppercase transition-all duration-500 ${scrolled ? "text-sm sm:text-lg text-navy-950 dark:text-gold-500" : "text-lg sm:text-2xl"}`}
              >
                {COMPANY_INFO.name}
              </h1>
              <p
                className={`text-stone-400 tracking-[0.3em] uppercase transition-all duration-500 ${scrolled ? "text-[0.5rem] opacity-0 h-0 overflow-hidden" : "text-[0.6rem] opacity-100"}`}
              >
                Brazilian Gold & Gift
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`text-sm font-light tracking-[0.15em] uppercase transition-all duration-300 relative group ${getTextColor(location.pathname === link.path)}`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-px bg-gold-500 transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? "w-full" : ""}`}
                ></span>
              </button>
            ))}
          </nav>

          {/* Icons & Lang Switcher */}
          <div className="flex items-center space-x-4 md:space-x-6">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className={`p-2 transition-colors ${getIconColor()}`}
              title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* User Icon */}
            <div className="relative">
              <button
                onClick={handleUserIconClick}
                className={`p-2 transition-colors ${user ? "text-gold-500" : getIconColor()}`}
                title={user ? user.name : dict.nav.login}
              >
                <UserIcon className="h-5 w-5" />
              </button>

              {/* Dropdown for Logged In User */}
              {isUserMenuOpen && user && (
                <div className="absolute right-0 mt-3 w-48 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md rounded-sm shadow-xl py-1 text-navy-900 dark:text-stone-200 border border-gray-100 dark:border-navy-800 z-50 animate-fade-in">
                  <div className="px-4 py-3 border-b border-gray-100 dark:border-navy-800">
                    <p className="text-sm font-bold text-navy-900 dark:text-white truncate font-serif">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {user.email}
                    </p>
                  </div>

                  {user.isAdmin && (
                    <button
                      onClick={() => {
                        navigate("/admin");
                        setIsUserMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gold-50 dark:hover:bg-navy-800 hover:text-gold-600 flex items-center transition-colors"
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      {dict.nav.admin}
                    </button>
                  )}

                  <button
                    onClick={() => {
                      onLogout();
                      setIsUserMenuOpen(false);
                      localStorage.removeItem("auth-storage");
                      localStorage.removeItem("token");
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center transition-colors"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    {dict.nav.logout}
                  </button>
                </div>
              )}
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 ${getIconColor()}`}
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-black/95 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 animate-fade-in shadow-xl">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  navigate(link.path);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium tracking-wide ${
                  location.pathname === link.path
                    ? "text-gold-600 bg-gold-50 dark:text-gold-500 dark:bg-navy-900/50"
                    : "text-gray-600 dark:text-stone-300 hover:text-navy-950 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-navy-900/30"
                }`}
              >
                {link.label}
              </button>
            ))}

            {user ? (
              <>
                {user.isAdmin && (
                  <button
                    onClick={() => {
                      onChangeView("ADMIN");
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-600 dark:text-stone-300 hover:text-navy-950 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-navy-900/30"
                  >
                    {dict.nav.admin}
                  </button>
                )}
                <button
                  onClick={() => {
                    onLogout();
                    setIsMenuOpen(false);
                    localStorage.removeItem("auth-storage");
                    localStorage.removeItem("token");
                  }}
                  className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-red-500 hover:bg-red-50 dark:hover:bg-navy-900/30"
                >
                  {dict.nav.logout} ({user.name})
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  onChangeView("LOGIN");
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gold-600 dark:text-gold-500 hover:bg-gold-50 dark:hover:bg-navy-900/30"
              >
                {dict.nav.login}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

interface FooterProps {
  dict: any;
}

export const Footer: React.FC<FooterProps> = ({ dict }) => {
  return (
    <footer className="bg-navy-950 text-white pt-16 pb-8 border-t border-white/5 transition-colors duration-300 dark:bg-black dark:border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 overflow-hidden rounded-full border border-gold-500/30 p-0.5">
                <img
                  src={"/sharmand-logo.jpg"}
                  alt="Logo"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-gold-500 tracking-wider uppercase">
                  {COMPANY_INFO.name}
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {dict.hero.description}
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-gold-500 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gold-500 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gold-500 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-white">
              {dict.nav.catalog}
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-gold-500 transition-colors">
                  {dict.catalog.categories.bar}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-500 transition-colors">
                  {dict.catalog.categories.coin}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-500 transition-colors">
                  {dict.catalog.categories.jewelry}
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-white">
              {dict.nav.contact}
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-gold-500 transition-colors">
                  {dict.nav.contact}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-500 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-500 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-white">
              {dict.nav.contact}
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-gold-500 shrink-0 rtl:ml-3 rtl:mr-0" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-gold-500 shrink-0 rtl:ml-3 rtl:mr-0" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights
            reserved.
          </p>
          <div className="flex items-center mt-4 md:mt-0">
            <span className="mr-2">Secured by</span>
            <ShieldCheck className="h-4 w-4 text-gold-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};
