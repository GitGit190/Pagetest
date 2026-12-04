import { ChevronDown, LogOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Link,
  matchPath,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import ApplicationIcon from "../assets/application.svg?react";
import AuthenticationIcon from "../assets/authentication.svg?react";
import EcommerceIcon from "../assets/ecommerce.svg?react";
import HomeIcon from "../assets/home.svg?react";
import Logo from "../assets/logo.svg?react";
import PagesIcon from "../assets/pages.svg?react";
import { useUser } from "../context/UserContext";
import {
  applicationLinks,
  authLinks,
  commerceGroups,
  commerceLinks,
  homeLinks,
  navigationLinks,
  pageGroups,
  pageLinks,
} from "../navigation";
import { Avatar } from "./Avatar";
import "./Sidebar.css";

const sections = [
  { label: "Applications", icon: ApplicationIcon, links: applicationLinks },
  { label: "E-commerce", icon: EcommerceIcon, links: commerceLinks },
  { label: "Authentication", icon: AuthenticationIcon, links: authLinks },
];

// Điều hướng nhóm Home và Pages.
export function Sidebar() {
  const { pathname } = useLocation();
  const { user, signOut } = useUser();
  const navigate = useNavigate();
  const name = user ? `${user.firstName} ${user.lastName}` : "Guest";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sidebar = useRef<HTMLElement>(null);
  const mobileMenuButton = useRef<HTMLButtonElement>(null);

  function logout() {
    signOut();
    navigate("/auth/sign-in", { replace: true });
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const mobileViewport = window.matchMedia("(max-width: 900px)");

    function handleOutsidePress(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !sidebar.current?.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        setMobileMenuOpen(false);
        mobileMenuButton.current?.focus();
      }
    }

    function closeOnResize(event: MediaQueryListEvent) {
      if (!event.matches) setMobileMenuOpen(false);
    }

    document.addEventListener("pointerdown", handleOutsidePress);
    document.addEventListener("keydown", handleEscape);
    mobileViewport.addEventListener("change", closeOnResize);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePress);
      document.removeEventListener("keydown", handleEscape);
      mobileViewport.removeEventListener("change", closeOnResize);
    };
  }, [mobileMenuOpen]);

  const active = navigationLinks.find(({ pattern }) =>
    matchPath(pattern, pathname),
  )?.path;
  const isHome = homeLinks.some(({ path }) => path === active);
  const isPages = [
    ...pageLinks,
    ...pageGroups.flatMap(({ links }) => links),
  ].some(({ path }) => path === active);

  function renderLink({ path, label }: { path: string; label: string }) {
    return (
      <NavLink
        key={path}
        to={path}
        end
        data-active={path === active}
        aria-current={path === active ? "page" : undefined}
        onClick={() => setMobileMenuOpen(false)}
      >
        {label}
      </NavLink>
    );
  }

  function renderSubgroup({ label, links }: (typeof pageGroups)[number]) {
    const isGroupActive = links.some(({ path }) => path === active);
    return (
      <details
        key={label + isGroupActive}
        className="sidebar-subgroup"
        open={isGroupActive}
      >
        <summary>
          {label}
          <ChevronDown
            size={15}
            className="sidebar-sub-chevron"
            aria-hidden="true"
          />
        </summary>
        <div className="sidebar-sub-links">{links.map(renderLink)}</div>
      </details>
    );
  }

  return (
    <aside className="sidebar" ref={sidebar}>
      <NavLink
        to="/dashboard"
        className="sidebar-brand"
        aria-label="Home"
        onClick={() => setMobileMenuOpen(false)}
      >
        <Logo aria-hidden="true" />
      </NavLink>

      <button
        ref={mobileMenuButton}
        type="button"
        className="sidebar-mobile-toggle"
        aria-controls="sidebar-navigation"
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen((open) => !open)}
      >
        Menu
        <ChevronDown size={15} aria-hidden="true" />
      </button>

      <nav
        id="sidebar-navigation"
        className="sidebar-navigation"
        aria-label="Main navigation"
      >
        <details
          key={isHome ? "home-active" : "home-idle"}
          className="sidebar-group"
          data-active={isHome}
          open={isHome}
        >
          <summary className="sidebar-group-title">
            <span className="sidebar-item-icon" aria-hidden="true">
              <HomeIcon />
            </span>
            Home
            <ChevronDown
              size={15}
              className="sidebar-chevron"
              aria-hidden="true"
            />
          </summary>
          <div className="sidebar-children">{homeLinks.map(renderLink)}</div>
        </details>

        <details
          key={isPages ? "pages-active" : "pages-idle"}
          className="sidebar-group"
          data-active={isPages}
          open={isPages}
        >
          <summary className="sidebar-group-title">
            <span className="sidebar-item-icon" aria-hidden="true">
              <PagesIcon />
            </span>
            Pages
            <ChevronDown
              size={15}
              className="sidebar-chevron"
              aria-hidden="true"
            />
          </summary>
          <div className="sidebar-children">
            {pageGroups.map(renderSubgroup)}
            {pageLinks.map(renderLink)}
          </div>
        </details>

        {sections.map(({ label, icon: Icon, links }) => {
          const isActive = links.some(({ path }) => path === active);

          return (
            <details
              key={label + isActive}
              className="sidebar-group"
              data-active={isActive}
              open={isActive}
            >
              <summary className="sidebar-group-title">
                <span className="sidebar-item-icon" aria-hidden="true">
                  <Icon />
                </span>
                {label}
                <ChevronDown
                  size={15}
                  className="sidebar-chevron"
                  aria-hidden="true"
                />
              </summary>
              {label === "E-commerce" ? (
                <div className="sidebar-children sidebar-commerce-children">
                  <span aria-disabled="true">Overview</span>
                  {commerceGroups.map(renderSubgroup)}
                </div>
              ) : (
                <div className="sidebar-children">
                  {links.map(renderLink)}
                  {label === "Authentication" && user && (
                    <button
                      className="sidebar-mobile-sign-out"
                      type="button"
                      onClick={logout}
                    >
                      Sign out
                    </button>
                  )}
                </div>
              )}
            </details>
          );
        })}
      </nav>

      <div className="sidebar-profile">
        <Avatar name={name} image={user?.image} />
        <Link
          className="sidebar-profile-text"
          to={user ? "/profile" : "/auth/sign-in"}
        >
          <strong>{user ? name : "Sign in"}</strong>
          {user && <span>{user.email}</span>}
        </Link>
        {user && (
          <button
            type="button"
            className="sidebar-sign-out"
            aria-label="Sign out"
            onClick={logout}
          >
            <LogOut size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </aside>
  );
}
