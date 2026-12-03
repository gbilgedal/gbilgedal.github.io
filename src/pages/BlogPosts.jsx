import { writing } from "../data.js";

export default function BlogPosts() {
  return (
    <div>
      <h1 className="page-title">Writing</h1>
      <p className="prose">
        Notes will land here. Until then, these are the longer pieces already
        out in the world.
      </p>
      {writing.map((piece) => (
        <article className="job" key={piece.title}>
          <h3>{piece.title}</h3>
          <div className="meta">
            {piece.year} · {piece.venue}
          </div>
        </article>
      ))}
    </div>
  );
}
