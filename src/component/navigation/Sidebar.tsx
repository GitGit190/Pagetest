import { useTranslation } from "react-i18next";
import { ChevronDown, LogOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Link,
  matchPath,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Logo from "@/assets/logo.svg?react";
import { useUser } from "@/context/UserContext";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { ThemeSwitcher } from "../ThemeSwitcher";
import { Avatar } from "../Avatar";
import { ConfirmAlertCard } from "../ConfirmAlertCard";
import { navigation, type NavigationNode } from "./navigation";
import "./Sidebar.css";

export function Sidebar() {
  const { t } = useTranslation("common");
  const { pathname } = useLocation();
  const { user, signOut } = useUser();
  const navigate = useNavigate();
  const name = user ? `${user.firstName} ${user.lastName}` : t("guest");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const sidebar = useRef<HTMLElement>(null);
  const mobileMenuButton = useRef<HTMLButtonElement>(null);

  function logout() {
    signOut();
    navigate("/auth/sign-in", { replace: true });
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const mobileViewport = window.matchMedia("(max-width: 900px)");

    function getLanguageDropdown() {
      const trigger = sidebar.current?.querySelector(
        ".language-switcher [aria-expanded='true']",
      );
      const id = trigger?.getAttribute("aria-controls");
      return id ? document.getElementById(id) : null;
    }

    function handleOutsidePress(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !sidebar.current?.contains(event.target) &&
        !getLanguageDropdown()?.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (
        event.key === "Escape" &&
        !event.defaultPrevented &&
        !confirmSignOut &&
        !getLanguageDropdown()
      ) {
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
  }, [mobileMenuOpen, confirmSignOut]);

  function isActive(node: NavigationNode): boolean {
    if (node.hidden) return false;
    if (node.type === "group") return node.children.some(isActive);
    return Boolean(node.path && matchPath(node.pattern ?? node.path, pathname));
  }

  function renderNode(node: NavigationNode, nested = false) {
    if (node.hidden) return null;
    const Icon = node.icon;
    if (node.type === "link") {
      return (
        <Link
          key={node.path}
          to={node.path}
          aria-current={isActive(node) ? "page" : undefined}
          onClick={() => setMobileMenuOpen(false)}
          className={`${nested ? "sidebar-subgroup" : "sidebar-group"} ${!node.path ? "pointer-events-none" : ""}`}
        >
          <summary className={nested ? undefined : "sidebar-group-title"}>
            {Icon && (
              <span className="sidebar-item-icon" aria-hidden="true">
                <Icon />
              </span>
            )}
            {t(node.label)}
          </summary>
        </Link>
      );
    }

    const active = isActive(node);
    return (
      <details
        key={node.label + active}
        className={nested ? "sidebar-subgroup" : "sidebar-group"}
        data-active={active}
        open={active}
      >
        <summary className={nested ? undefined : "sidebar-group-title"}>
          {Icon && (
            <span className="sidebar-item-icon" aria-hidden="true">
              <Icon />
            </span>
          )}
          {t(node.label)}
          <ChevronDown
            size={15}
            className={nested ? "sidebar-sub-chevron" : "sidebar-chevron"}
            aria-hidden="true"
          />
        </summary>
        <div
          className={nested ? "sidebar-sub-links" : "sidebar-children"}
          data-spacing={node.spacing}
        >
          {node.children.map((child) => renderNode(child, true))}
        </div>
      </details>
    );
  }

  return (
    <aside className="sidebar" ref={sidebar}>
      <NavLink
        to="/dashboard"
        className="sidebar-brand"
        aria-label={t("home")}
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
        {t("menu")}
        <ChevronDown size={15} aria-hidden="true" />
      </button>

      <nav
        id="sidebar-navigation"
        className="sidebar-navigation"
        data-compact={
          navigation.items.filter((node) => !node.hidden).length > 9
        }
        aria-label={t("mainNavigation")}
      >
        {navigation.items.map((node) => renderNode(node))}
        <div className="sidebar-account">
          <div className="appearance-controls">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
          <div className="sidebar-profile">
            <Avatar name={name} image={user?.image} />
            <Link
              className="sidebar-profile-text"
              to={user ? "/profile" : "/auth/sign-in"}
            >
              <strong>{user ? name : t("signIn")}</strong>
              {user && <span>{user.email}</span>}
            </Link>
            {user && (
              <button
                type="button"
                className="sidebar-sign-out"
                aria-label={t("signOut")}
                onClick={() => setConfirmSignOut(true)}
              >
                <LogOut size={16} aria-hidden="true" />
              </button>
            )}
          </div>
          {user && (
            <button
              className="sidebar-mobile-sign-out"
              type="button"
              onClick={() => setConfirmSignOut(true)}
            >
              {t("signOut")}
            </button>
          )}
        </div>
      </nav>
      {confirmSignOut && (
        <ConfirmAlertCard
          title={t("signOut")}
          message={t("confirmSignOut")}
          icon={<LogOut size={20} />}
          confirmLabel={t("signOut")}
          cancelLabel={t("cancel")}
          onCancel={() => setConfirmSignOut(false)}
          onConfirm={logout}
        />
      )}
    </aside>
  );
}
