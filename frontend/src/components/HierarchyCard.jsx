import {
  buildTreeLines
} from "../utils/treeRenderer";

export default function HierarchyCard({
  hierarchy
}) {

  const cyclic =
    hierarchy.has_cycle;

  return (
    <div
      className={`hierarchy-card ${
        cyclic ? "cyclic" : ""
      }`}
    >

      <div className="hcard-header">

        <span className="hcard-root">
          {hierarchy.root}
        </span>

        {
          cyclic
          ?
          <span className="badge badge-cycle">
            cycle
          </span>

          :
          <span className="badge badge-depth">
            depth {hierarchy.depth}
          </span>
        }

      </div>

      <div className="hcard-body">

        {
          cyclic
          ?
          <div className="cycle-notice">
            Circular dependency detected
          </div>

          :
          <pre className="tree-display">
            {
              buildTreeLines(
                hierarchy.root,
                hierarchy.tree
              )
            }
          </pre>
        }

      </div>

    </div>
  );
}