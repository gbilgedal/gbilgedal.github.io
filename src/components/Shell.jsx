import { NavLink } from "react-router-dom";
import CipherBar from "./CipherBar.jsx";
import ConsoleTrees from "./ConsoleTrees.jsx";

const links = [
  { to: "/", label: "home", end: true },
  { to: "/about", label: "about" },
  { to: "/projects", label: "work" },
  { to: "/blogposts", label: "writing" },
  { to: "/resume", label: "resume" },
  { to: "/contact", label: "contact" },
];

export default function Shell({ children }) {
  return (
    <div className="app">
      <header className="mast">
        <nav className="cell-nav">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="paper">{children}</main>
      <ConsoleTrees />
      <CipherBar />
    </div>
  );
}
