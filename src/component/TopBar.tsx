import SearchIcon from "../assets/search.svg?react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navigationLinks } from "../navigation";
import "./TopBar.css";

const pages = navigationLinks.map(({ label, path }) => ({
  label,
  route: path,
}));

// Tiêu đề và ô tìm kiếm ở đầu mỗi màn hình Home.
export function TopBar({ title }: { title: string }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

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
            navigate(matches[0].route);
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
          <SearchIcon/>
        </button>

        {search && (
          <div className="top-bar-results">
            {matches.length ? (
              matches.map(({ label, route }) => (
                <Link key={route} to={route} onClick={() => setQuery("")}>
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
