import { Link } from "react-router-dom";
import { profile } from "../data.js";

export default function Home() {
  return (
    <div className="home">
      <h1>G. Bilge Dal</h1>
      <p className="lede">
        Security engineer at Trendyol. Detection, response, and hunting across
        hybrid cloud, threat intelligence and malware analysis underneath,
        with a growing focus on post-quantum cryptography.
      </p>
      <div className="cta-row">
        <Link className="btn" to="/about">
          whoami
        </Link>
        <Link className="btn ghost" to="/contact">
          send_signal
        </Link>
        <a className="btn ghost" href={profile.resume} target="_blank" rel="noopener noreferrer">
          cv.pdf
        </a>
      </div>
    </div>
  );
}
