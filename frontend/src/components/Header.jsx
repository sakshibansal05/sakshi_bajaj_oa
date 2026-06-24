export default function Header() {
  return (
    <div className="header">
      <div className="header-eyebrow">
        POST /bfhl
      </div>

      <h1>
        Node Graph
        <br />
        <span>Processor</span>
      </h1>

      <p className="header-sub">
        Enter parent→child edges to build and analyse
        hierarchical trees. Detect cycles,
        multi-root forests, duplicate edges,
        and invalid inputs.
      </p>
    </div>
  );
}