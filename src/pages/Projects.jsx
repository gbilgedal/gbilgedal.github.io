import { projects } from "../data.js";

export default function Projects() {
  return (
    <div>
      <h1 className="page-title">Work</h1>
      <p className="prose">
        Public builds from hackathons, labs, and school. Day-job detection work
        stays off this page on purpose.
      </p>
      {projects.map((project) => (
        <article className="project" key={project.name}>
          <div>
            <h3>{project.name}</h3>
            <div className="award">{project.award}</div>
            <p>{project.desc}</p>
            <div className="links">
              {project.href ? (
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  source
                </a>
              ) : null}
              {project.live ? (
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  live
                </a>
              ) : null}
            </div>
          </div>
          {project.image ? (
            <img
              className="thumb"
              src={`${import.meta.env.BASE_URL}${project.image}`}
              alt=""
            />
          ) : null}
        </article>
      ))}
    </div>
  );
}
