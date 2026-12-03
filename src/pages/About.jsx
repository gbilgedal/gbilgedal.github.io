import { about, courses, education, experience, skills, volunteer } from "../data.js";

export default function About() {
  return (
    <div>
      <div className="about-grid">
        <img className="portrait" src={`${import.meta.env.BASE_URL}profile.png`} alt="G. Bilge Dal" />
        <div>
          <h1 className="page-title">About</h1>
          <div className="prose">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Experience</h2>
        {experience.map((job) => (
          <article className="job" key={job.org}>
            <h3>
              {job.title} · {job.org}
            </h3>
            <div className="meta">
              {job.place} · {job.dates}
              {job.note ? ` · ${job.note}` : ""}
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="section">
        <h2>Education</h2>
        {education.map((ed) => (
          <article className="job" key={ed.name}>
            <h3>{ed.name}</h3>
            <div className="meta">
              {ed.dates} · {ed.detail}
            </div>
          </article>
        ))}
      </div>

      <div className="section">
        <h2>Stack</h2>
        <div className="skills">
          <p>
            <b>security: </b>
            {skills.security}
          </p>
          <p>
            <b>cloud & infra: </b>
            {skills.cloud}
          </p>
          <p>
            <b>languages: </b>
            {skills.languages}
          </p>
          <p>
            <b>web: </b>
            {skills.web}
          </p>
        </div>
      </div>

      <div className="section">
        <h2>Selected courses</h2>
        {courses.map((c) => (
          <article className="job" key={c.name}>
            <h3>{c.name}</h3>
            <div className="meta">{c.dates}</div>
            <p className="prose" style={{ margin: 0 }}>
              {c.detail}
            </p>
          </article>
        ))}
      </div>

      <div className="section">
        <h2>Communities</h2>
        <ul className="prose">
          {volunteer.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
