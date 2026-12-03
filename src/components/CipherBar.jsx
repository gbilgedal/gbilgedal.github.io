import { useEffect, useState } from "react";
import { profile } from "../data.js";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons.jsx";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function scrambleToward(target, tick) {
  return target
    .split("")
    .map((ch, i) => {
      if (ch === " ") return " ";
      if (tick > i + 3) return ch;
      return GLYPHS[(tick * 7 + i * 13) % GLYPHS.length].toLowerCase();
    })
    .join("");
}

export default function CipherBar() {
  const phrase = profile.tagline;
  const [text, setText] = useState(phrase);

  useEffect(() => {
    let tick = 0;
    const id = setInterval(() => {
      tick += 1;
      setText(scrambleToward(phrase, tick));
      if (tick > phrase.length + 6) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [phrase]);

  return (
    <div className="cipher-bar">
      <span className="cipher-text" aria-label={phrase}>
        {text}
      </span>
      <span className="foot-social">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <GitHubIcon />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </span>
    </div>
  );
}
