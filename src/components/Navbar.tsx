import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import InquiryDialog from "@/components/InquiryDialog";
import logoIcon from "@/assets/logo-icon.webp";

const CALENDLY_URL = "https://calendly.com/blythe-karow/new-client-introductory-meeting";
const SUBSTACK_URL = "https://thedevicefiles.substack.com";

const insightsItems = [
  { label: "The Spotlight", to: "/spotlight" },
  { label: "CES Health Tech Guide", to: "/ces" },
  { label: "The Device Files", href: SUBSTACK_URL, external: true },
  { label: "Thought Leadership Series", href: "/the-device-files" },
  { label: "Speaking & Media", to: "/insights" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const linkClass = (path: string) =>
    `font-medium transition-colors ${
      location.pathname === path ? "text-primary" : "text-background hover:text-primary"
    }`;

  const insightsActive = ["/spotlight", "/ces", "/insights"].includes(location.pathname);

  const contactTrigger = (
    <button className="font-medium transition-colors text-background hover:text-primary">
      Contact
    </button>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-foreground shadow-lg py-3" : "bg-foreground py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo + Company Name */}
          <Link to="/" className="flex items-center gap-4">
            <img
              src={logoIcon}
              alt="The Karow Advisory Group"
              className={`transition-all duration-300 ${
                isScrolled ? "h-12 w-12" : "h-14 w-14"
              }`}
            />
            <span
              className={`font-semibold text-background uppercase transition-all duration-300 hidden sm:block ${
                isScrolled ? "text-base tracking-wider" : "text-lg tracking-wider"
              }`}
            >
              The Karow Advisory Group
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/services" className={linkClass("/services")}>
              Services
            </Link>
            <Link to="/institute" className={linkClass("/institute")}>
              Commercialization Institute
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex items-center gap-1 font-medium transition-colors outline-none ${
                  insightsActive ? "text-primary" : "text-background hover:text-primary"
                }`}
              >
                Insights
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="z-[60]">
                {insightsItems.map((item) =>
                  item.to ? (
                    <DropdownMenuItem key={item.label} asChild>
                      <Link to={item.to} className="cursor-pointer">
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem key={item.label} asChild>
                      <a
                        href={item.href}
                        className="cursor-pointer"
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {item.label}
                      </a>
                    </DropdownMenuItem>
                  )
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link to="/about" className={linkClass("/about")}>
              About
            </Link>
            <InquiryDialog
              trigger={contactTrigger}
              formType="contact"
              title="Contact The Karow Advisory Group"
              description="Tell us a little about you and what you are working on."
              messageLabel="How can we help?"
            />
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
            >
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Let's Talk
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-background"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-background/20 pt-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <Link to="/services" onClick={closeMobileMenu} className={linkClass("/services")}>
                Services
              </Link>
              <Link to="/institute" onClick={closeMobileMenu} className={linkClass("/institute")}>
                Commercialization Institute
              </Link>
              <span className="text-sm uppercase tracking-wider text-background/60">
                Insights
              </span>
              <div className="flex flex-col gap-3 pl-4">
                {insightsItems.map((item) =>
                  item.to ? (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={closeMobileMenu}
                      className={linkClass(item.to)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="font-medium text-background hover:text-primary transition-colors"
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {item.label}
                    </a>
                  )
                )}
              </div>
              <Link to="/about" onClick={closeMobileMenu} className={linkClass("/about")}>
                About
              </Link>
              <InquiryDialog
                trigger={
                  <button className="font-medium text-left text-background hover:text-primary transition-colors">
                    Contact
                  </button>
                }
                formType="contact"
                title="Contact The Karow Advisory Group"
                description="Tell us a little about you and what you are working on."
                messageLabel="How can we help?"
              />
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors w-full"
              >
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  Let's Talk
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
