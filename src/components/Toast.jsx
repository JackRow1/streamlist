import "./Toast.css";

function Toast({ message, visible }) {
  if (!visible) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      {message}
    </div>
  );
}

export default Toast;
