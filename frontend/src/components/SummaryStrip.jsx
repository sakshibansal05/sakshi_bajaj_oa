export default function SummaryStrip({
  summary,
  count,
  user
}) {

  return (
    <>
      <div className="section-label">
        User Information
      </div>

      <div className="summary-strip">

        <div className="summary-card">
          <div className="summary-num small">
            {user.user_id}
          </div>
          <div className="summary-label">
            USER ID
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-num small">
            {user.email_id}
          </div>
          <div className="summary-label">
            EMAIL
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-num small">
            {user.college_roll_number}
          </div>
          <div className="summary-label">
            ROLL NO
          </div>
        </div>

      </div>

      <div className="section-label">
        Summary
      </div>

      <div className="summary-strip">

        <div className="summary-card">
          <div
            className="summary-num"
            style={{color:"var(--green)"}}
          >
            {summary.total_trees}
          </div>

          <div className="summary-label">
            Valid Trees
          </div>
        </div>

        <div className="summary-card">
          <div
            className="summary-num"
            style={{color:"var(--amber)"}}
          >
            {summary.total_cycles}
          </div>

          <div className="summary-label">
            Cycles
          </div>
        </div>

        <div className="summary-card">
          <div
            className="summary-num"
            style={{color:"var(--cyan)"}}
          >
            {count}
          </div>

          <div className="summary-label">
            Components
          </div>
        </div>

        <div className="summary-card">
          <div
            className="summary-num"
            style={{color:"var(--purple)"}}
          >
            {
              summary.largest_tree_root
            }
          </div>

          <div className="summary-label">
            Deepest Root
          </div>
        </div>

      </div>
    </>
  );
}