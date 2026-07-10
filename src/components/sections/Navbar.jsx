import { useEffect, useState } from "react";
import logo from "../../assets/logo/logo.png";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  {
    label: "Services",
    href: "#services",
    dropdown: [
      { label: "App Development", href: "/services/app-development" },
      { label: "Website Development", href: "/services/website-development" },
    ],
  },
  { label: "Technologies", href: "#technologies" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#14162B]/90 backdrop-blur-xl shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 md:h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Logo */}
        <a href="#home" className="flex items-center">
          <img
            src={logo}
            alt="Nadan Dev Labs"
            className="h-auto w-36 sm:w-40 md:w-44 lg:w-48 object-contain"
          />
        </a>

        <ul className="hidden items-center gap-6 xl:gap-10 lg:flex">
          {links.map((link) =>
            link.dropdown ? (
              <li key={link.href} className="group relative">
                <a
                  href={link.href}
                  className="relative flex items-center gap-1 font-semibold tracking-wide text-white transition-all duration-300 hover:text-[#A855F7]
          after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0
          after:bg-[#A855F7] after:transition-all after:duration-300
          group-hover:after:w-full"
                >
                  {link.label}

                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </a>

                {/* Dropdown */}
                <div
                  className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-4 opacity-0
          transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <div className="w-52 sm:w-56 overflow-hidden rounded-2xl border border-white/10 bg-[#14162B]/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,.4)]">
                    <div className="h-[3px] w-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />

                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="block px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/5 hover:text-[#A855F7]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ) : (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative font-semibold tracking-wide text-white transition-all duration-300 hover:text-[#A855F7]
          after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0
          after:bg-[#A855F7] after:transition-all after:duration-300
          hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ),
          )}
        </ul>

        {/* Button */}
        <div className="hidden lg:block">
          <Button
            href="#contact"
            className="!rounded-full !px-6 xl:!px-8 !py-3 !font-semibold
            !text-white
            !bg-gradient-to-r
            !from-[#7C3AED]
            !to-[#A855F7]
            hover:!from-[#6D28D9]
            hover:!to-[#9333EA]
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_10px_30px_rgba(168,85,247,.35)]"
          >
            Contact Us
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
         className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
        >
          <span className="text-2xl">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* ================= Mobile Menu ================= */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "max-h-[650px]" : "max-h-0"
        }`}
      >
        <div className="border-t border-white/10 bg-[#14162B]/95 backdrop-blur-xl">
          <ul className="space-y-2 px-4 sm:px-6 py-5 sm:py-6">
            {links.map((link) =>
              link.dropdown ? (
                <li key={link.href}>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-white transition hover:bg-white/5 hover:text-[#A855F7]"
                  >
                    {link.label}

                    <svg
                      viewBox="0 0 24 24"
                      className={`h-4 w-4 transition-transform duration-300 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileServicesOpen ? "max-h-40" : "max-h-0"
                    }`}
                  >
                    <div className="space-y-1 pl-4 pt-1">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => {
                            setOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className="block rounded-xl px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-[#A855F7]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-white transition hover:bg-white/5 hover:text-[#A855F7]"
                  >
                    {link.label}
                  </a>
                </li>
              ),
            )}

            <li className="pt-3">
              <Button
                href="#contact"
                onClick={() => setOpen(false)}
                className="w-full !rounded-full"
              >
                Contact Us
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
