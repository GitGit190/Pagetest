import SearchIcon from "@/assets/search.svg?react";
import { useEffect, useState } from "react";
import { Link, matchPath, useLocation, useNavigate } from "react-router-dom";
import { navigation, type NavigationNode } from "./navigation";
import "./TopBar.css";

type PageLink = Extract<NavigationNode, { type: "link" }>;

function collectPages(nodes: NavigationNode[]): PageLink[] {
  return nodes.flatMap((node) => {
    if (node.type === "group") return collectPages(node.children);
    return node.path ? [node] : [];
  });
}

const pages = collectPages(navigation.items);

// Tiêu đề và ô tìm kiếm ở đầu mỗi màn hình Home.
export function TopBar() {
  const [query, setQuery] = useState("");
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const activeLink = pages.find((page) =>
    matchPath(page.pattern ?? page.path, pathname),
  );
  const title = activeLink?.title ?? activeLink?.label ?? "Dashboard";

  useEffect(() => {
    document.title = title;
  }, [title]);

  if (matchPath("/commerce/products", pathname)) {
    return null;
  }

  const search = query.trim().toLowerCase();
  const matches = search
    ? pages.filter(({ label }) => label.toLowerCase().includes(search))
    : [];

  return (
    <header className="top-bar">
      <h1 className="page-heading">{title}</h1>

      <form
        className="top-bar-search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (matches[0]) {
            navigate(matches[0].path);
            setQuery("");
          }
        }}
      >
        <input
          aria-label="Search pages"
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
          }}
          placeholder="Search anything here..."
          type="search"
          value={query}
        />
        <button type="submit" aria-label="Search">
          <SearchIcon />
        </button>

        {search && (
          <div className="top-bar-results">
            {matches.length ? (
              matches.map(({ label, path }) => (
                <Link key={path} to={path} onClick={() => setQuery("")}>
                  {label}
                </Link>
              ))
            ) : (
              <span>No pages found</span>
            )}
          </div>
        )}
      </form>
    </header>
  );
}
