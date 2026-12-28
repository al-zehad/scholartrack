import { Menu, Moon, Plus, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getPageMeta } from "../../config/navigation.js";
import Button from "../common/Button.jsx";
import "./Header.css";

/**
 * Persistent top header.
 *
 * @param {Function} onOpenNav      Opens the mobile navigation drawer.
 * @param {boolean} isNavOpen       Whether the drawer is currently open.
 * @param {object} navToggleRef     Ref to the toggle, so focus can be returned
 *                                  to it when the drawer closes.
 */
export default function Header({ onOpenNav, isNavOpen, navToggleRef }) {
  const { pathname } = useLocation();
  const { title, description } = getPageMeta(pathname);
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      window.localStorage.setItem("scholartrack.theme", theme);
    } catch {
      // Theme switching still works for this session if storage is blocked.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  // Hide the primary action on the create page itself to avoid a redundant control.
  const showAddAction = pathname !== "/scholarships/new";

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__left">
          <button
            type="button"
            ref={navToggleRef}
            className="app-header__nav-toggle"
            onClick={onOpenNav}
            aria-label="Open navigation"
            aria-controls="app-sidebar"
            aria-expanded={isNavOpen}
          >
            <Menu size={20} aria-hidden="true" />
          </button>

          <div className="app-header__titles">
            <h1 className="app-header__title">{title}</h1>
            {description && (
              <p className="app-header__description">{description}</p>
            )}
          </div>
        </div>

        <div className="app-header__actions">
          <button
            type="button"
            className="app-header__theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          {showAddAction && (
            <Button
              as={Link}
              to="/scholarships/new"
              icon={Plus}
              className="app-header__action"
              aria-label="Add Scholarship"
            >
              Add Scholarship
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
