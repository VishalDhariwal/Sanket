import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MagneticText } from "./MagneticProximity";
import { ThermosLogo } from "./ThermosLogo";

export interface NavItem {
  label: string;
  sceneIndex?: number;
  href?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Problem Statement", sceneIndex: 0, href: "/?scene=0" },
  { label: "The Gap", sceneIndex: 1, href: "/?scene=1" },
  { label: "Solution", sceneIndex: 2, href: "/?scene=2" },
  { label: "Approach", sceneIndex: 3, href: "/?scene=3" },
  { label: "About", sceneIndex: 4, href: "/about" },
  { label: "Observatory", href: "/observatory" },
];

interface NavbarProps {
  light?: boolean;
  currentScene?: number;
  onSelectScene?: (sceneIndex: number) => void;
  onLaunch?: () => void;
}

export function Navbar({
  light = false,
  currentScene,
  onSelectScene,
  onLaunch,
}: NavbarProps) {
  const [location, setLocation] = useState("/");
  useEffect(() => {
    if (typeof window !== "undefined") {
      setLocation(window.location.pathname);
    }
  }, []);

  const navigate = (path: string) => {
    if (typeof window !== "undefined") {
      window.location.href = path;
    }
  };

  const [open, setOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const dashboard = location === "/intelligence";
  const isHome = location === "/";
  const close = () => {
    setOpen(false);
    setHoveredNav(null);
  };

  const handleClickItem = (item: NavItem) => {
    close();
    if (isHome && item.sceneIndex !== undefined && onSelectScene) {
      onSelectScene(item.sceneIndex);
      return;
    }
    if (item.href === "/about") {
      window.location.href = "/about";
      return;
    }
    if (item.href === "/observatory" || item.href === "/gallery") {
      window.location.href = "/observatory";
      return;
    }
    if (item.href) {
      navigate(item.href);
    }
  };

  const isItemActive = (item: NavItem): boolean => {
    if (location === "/about") {
      return item.label === "About";
    }
    if (location === "/observatory" || location === "/gallery") {
      return item.label === "Observatory";
    }
    if (isHome && currentScene !== undefined) {
      if (item.sceneIndex !== undefined) {
        return currentScene === item.sceneIndex;
      }
      return false;
    }
    if (item.href && location === item.href) return true;
    return false;
  };

  return (
    <header
      className={`thermos-nav ${open ? "thermos-nav--open" : ""}`}
    >
      <div className="thermos-nav__inner">
        <ThermosLogo inverted />
        <nav 
          className="thermos-nav__links" 
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {NAV_ITEMS.map((item) => {
            const isCurrentActive = isItemActive(item);
            const isVisuallyHighlighted = hoveredNav !== null ? hoveredNav === item.label : isCurrentActive;
            const labelText = item.label.toUpperCase();
            
            const linkContent = (
              <>
                <span className="relative z-10 transition-colors duration-[220ms] ease-out">
                  <MagneticText>{labelText}</MagneticText>
                </span>
                {/* Underline: animates smoothly from center/left to full width */}
                <span
                  className="absolute -bottom-[3px] left-0 right-0 h-[1.5px] bg-[#19D3C5] transition-all duration-[260ms] ease-out pointer-events-none"
                  style={{
                    width: isVisuallyHighlighted ? "100%" : "0%",
                    opacity: isVisuallyHighlighted ? 1 : 0,
                    boxShadow: isVisuallyHighlighted ? "0 0 6px rgba(25, 211, 197, 0.35)" : "none",
                    margin: "0 auto",
                  }}
                />
              </>
            );

            const commonClasses = `nav-link-btn relative flex flex-col items-center cursor-pointer transition-colors duration-[220ms] ease-out ${
              isVisuallyHighlighted ? "!text-[#19D3C5] font-semibold" : "!text-[#8D9393] hover:!text-[#19D3C5] font-medium"
            }`;

            if (isHome && onSelectScene && item.sceneIndex !== undefined) {
              return (
                <button
                  key={item.label}
                  type="button"
                  className={commonClasses}
                  onMouseEnter={() => setHoveredNav(item.label)}
                  onClick={() => handleClickItem(item)}
                >
                  {linkContent}
                </button>
              );
            }
            if (item.href === "/observatory" || item.href === "/gallery") {
              return (
                <a
                  key={item.label}
                  href="/observatory"
                  className={commonClasses}
                  onMouseEnter={() => setHoveredNav(item.label)}
                  onClick={close}
                >
                  {linkContent}
                </a>
              );
            }
            if (item.href === "/about") {
              return (
                <a
                  key={item.label}
                  href="/about"
                  className={commonClasses}
                  onMouseEnter={() => setHoveredNav(item.label)}
                  onClick={close}
                >
                  {linkContent}
                </a>
              );
            }
            return (
              <a
                key={item.label}
                href={item.href || "/"}
                className={commonClasses}
                onMouseEnter={() => setHoveredNav(item.label)}
                onClick={close}
              >
                {linkContent}
              </a>
            );
          })}
        </nav>
        <div className="thermos-nav__actions">
          {/* Right CTA Button: LAUNCH LIVE MAP */}
          <button
            type="button"
            className="group hidden sm:inline-flex items-center gap-2 h-[38px] px-[22px] rounded-full border border-[rgba(20,200,175,0.45)] bg-[rgba(5,20,17,0.55)] text-[#F2F2EF] hover:text-white hover:border-[#19D3C5] hover:bg-[rgba(10,50,43,0.75)] hover:shadow-[0_0_14px_rgba(0,210,180,0.14)] transition-all duration-[250ms] ease-out font-mono text-[10px] font-bold tracking-[0.14em] uppercase cursor-pointer"
            onClick={
              onLaunch ??
              (() => {
                navigate("/intelligence");
              })
            }
          >
            <span>LAUNCH LIVE MAP</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#19D3C5] group-hover:translate-x-[3px] group-hover:-translate-y-[3px] transition-transform duration-[250ms] ease-out" />
          </button>
          <button
            type="button"
            className="nav-menu md:hidden"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="thermos-nav__mobile" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.label}
                type="button"
                className={active ? "is-active" : ""}
                onClick={() => handleClickItem(item)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} />
              </button>
            );
          })}
          <button
            type="button"
            className="nav-cta nav-cta--mobile"
            onClick={
              onLaunch ??
              (() => {
                navigate("/intelligence");
              })
            }
          >
            <span>LAUNCH LIVE MAP</span>
            <ArrowUpRight size={14} className="nav-cta__icon" />
          </button>
        </nav>
      )}
    </header>
  );
}
