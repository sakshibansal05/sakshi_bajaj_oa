export default function StatusBar({
  status
}) {

  if (!status.text) return null;

  return (
    <div
      className={`status-bar visible ${status.type}`}
    >
      {
        status.type === "loading" &&
        <div className="spinner"></div>
      }

      <span>{status.text}</span>
    </div>
  );
}