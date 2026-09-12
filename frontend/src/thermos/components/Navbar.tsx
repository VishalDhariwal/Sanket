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
  { label: "Capabilities", sceneIndex: 4, href: "/?scene=4" },
  { label: "About", sceneIndex: 6, href: "/?scene=6" },
  { label: "Observatory", href: "/gallery" },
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
  const dashboard = location === "/intelligence";
  const isHome = location === "/";
  const close = () => setOpen(false);

  const handleClickItem = (item: NavItem) => {
    close();
    if (item.href === "/gallery") {
      window.location.href = "/gallery";
    } else if (isHome && item.sceneIndex !== undefined && onSelectScene) {
      onSelectScene(item.sceneIndex);
    } else if (item.href) {
      navigate(item.href);
    }
  };

  const isItemActive = (item: NavItem): boolean => {
    if (isHome && currentScene !== undefined) {
      if (item.sceneIndex === undefined) {
        return location === item.href;
      }
      if (item.sceneIndex === 0 && currentScene === 0) return true;
      if (item.sceneIndex === 1 && currentScene === 1) return true;
      if (item.sceneIndex === 2 && currentScene === 2) return true;
      if (item.sceneIndex === 3 && currentScene === 3) return true;
      if (item.sceneIndex === 4 && (currentScene === 4 || currentScene === 5)) return true;
      if (item.sceneIndex === 6 && currentScene === 6) return true;
      return currentScene === item.sceneIndex;
    }
    if ((item.href === "/about" || item.href === "/?scene=6") && (location === "/about" || location.includes("scene=6"))) return true;
    return false;
  };

  return (
    <header
      className={`thermos-nav ${open ? "thermos-nav--open" : ""}`}
    >
      <div className="thermos-nav__inner">
        <ThermosLogo inverted />
        <nav className="thermos-nav__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            if (item.href === "/gallery") {
              return (
                <a
                  key={item.label}
                  href="/gallery"
                  className="nav-link-btn"
                  onClick={close}
                >
                  <MagneticText>{item.label}</MagneticText>
                </a>
              );
            }
            if (isHome && onSelectScene && item.sceneIndex !== undefined) {
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`nav-link-btn ${active ? "is-active" : ""}`}
                  onClick={() => handleClickItem(item)}
                >
                  <MagneticText>{item.label}</MagneticText>
                </button>
              );
            }
            return (
              <a
                key={item.label}
                href={item.href || "/"}
                className={active ? "is-active" : ""}
                onClick={close}
              >
                <MagneticText>{item.label}</MagneticText>
              </a>
            );
          })}
        </nav>
        <div className="thermos-nav__actions">
          <button
            type="button"
            className="nav-cta"
            onClick={
              onLaunch ??
              (() => {
                navigate("/intelligence");
              })
            }
          >
            <span>Launch Intelligence Map</span>
            <ArrowUpRight size={14} className="nav-cta__icon" />
          </button>
          <button
            type="button"
            className="nav-menu"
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
            <span>Launch Intelligence Map</span>
            <ArrowUpRight size={14} className="nav-cta__icon" />
          </button>
        </nav>
      )}
    </header>
  );
}
