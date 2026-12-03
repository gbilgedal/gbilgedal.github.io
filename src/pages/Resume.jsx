import { certs, profile } from "../data.js";

export default function Resume() {
  return (
    <div>
      <h1 className="page-title">Resume</h1>
      <div className="resume-box">
        <a href={profile.resume} target="_blank" rel="noopener noreferrer">
          download cv.pdf
        </a>
      </div>
      <div className="section">
        <h2>Certifications</h2>
        <div className="certs">
          {certs.map((c) => (
            <div className="cert" key={c.name}>
              <strong>{c.name}</strong>
              <span>
                {c.org} · {c.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
