import { useState } from "react";

function StreamList() {
  // State variables (rubric)
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all"); // extra functionality

  // Add new item
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const newItem = {
      id: Date.now(),
      text,
      completed: false,
    };

    setItems([newItem, ...items]);
    setInput(""); // clear input after submit (rubric)
  };

  // Delete item
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));

    // If you delete the one you're editing, exit edit mode
    if (editingId === id) {
      setEditingId(null);
      setEditText("");
    }
  };

  // Complete/Uncomplete
  const toggleComplete = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Start editing
  const startEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  // Save edit
  const saveEdit = (id) => {
    const next = editText.trim();
    if (!next) return;

    setItems(
      items.map((item) => (item.id === id ? { ...item, text: next } : item))
    );
    setEditingId(null);
    setEditText("");
  };

  // Cancel edit (extra user-friendly)
  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  // Filtered view
  const filteredItems = items.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  // Small inline styles to make it look clean (optional but helpful for demo)
  const styles = {
    container: { padding: 20, maxWidth: 800, margin: "0 auto" },
    formRow: { display: "flex", gap: 10, alignItems: "center" },
    input: { flex: 1, padding: "10px 12px" },
    iconBtn: {
      padding: "8px 10px",
      cursor: "pointer",
      borderRadius: 6,
      border: "1px solid #999",
      background: "#f3f4f6",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    },
    filters: { marginTop: 12, display: "flex", gap: 8 },
    list: { marginTop: 18, paddingLeft: 0 },
    itemRow: {
      listStyle: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      padding: "10px 12px",
      border: "1px solid #ddd",
      borderRadius: 10,
      marginBottom: 10,
    },
    itemText: (completed) => ({
      flex: 1,
      fontWeight: 600,
      textDecoration: completed ? "line-through" : "none",
      opacity: completed ? 0.65 : 1,
    }),
    actions: { display: "flex", gap: 6 },
    editRow: { display: "flex", gap: 8, flex: 1 },
    smallBtn: {
      padding: "8px 10px",
      cursor: "pointer",
      borderRadius: 6,
      border: "1px solid #999",
      background: "#fff",
    },
  };

  return (
    <div style={styles.container}>
      <h1>My StreamList</h1>

      {/* Add item form */}
      <form onSubmit={handleSubmit} style={styles.formRow}>
        <input
          type="text"
          value={input}
          placeholder="Enter a movie or show"
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
        />

        {/* Icon button using Google Fonts Material Symbols */}
        <button type="submit" className="icon-btn">
  <span className="material-symbols-outlined">add</span>
</button>
       </form>

      {/* Filters (extra functionality) */}
      <div style={styles.filters}>
        <button type="button" onClick={() => setFilter("all")} style={styles.smallBtn}>
          All
        </button>
        <button type="button" onClick={() => setFilter("active")} style={styles.smallBtn}>
          Active
        </button>
        <button type="button" onClick={() => setFilter("completed")} style={styles.smallBtn}>
          Completed
        </button>
      </div>

      {/* Display list */}
      <ul style={styles.list}>
        {filteredItems.length === 0 && <p>No items yet.</p>}

        {filteredItems.map((item) => (
          <li key={item.id} style={styles.itemRow}>
            {/* Edit mode */}
            {editingId === item.id ? (
              <div style={styles.editRow}>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={styles.input}
                />

                <button
                  type="button"
                  onClick={() => saveEdit(item.id)}
                  style={styles.iconBtn}
                  title="Save"
                >
                  <span className="material-symbols-outlined">check</span>
                </button>

                <button
                  type="button"
                  onClick={cancelEdit}
                  style={styles.iconBtn}
                  title="Cancel"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            ) : (
              <>
                {/* Normal view */}
                <span style={styles.itemText(item.completed)}>{item.text}</span>

                <div style={styles.actions}>
                  {/* Complete */}
                  <button
                    type="button"
                    onClick={() => toggleComplete(item.id)}
                    style={styles.iconBtn}
                    title={item.completed ? "Mark Active" : "Mark Complete"}
                  >
                    <span className="material-symbols-outlined">
                      {item.completed ? "undo" : "task_alt"}
                    </span>
                  </button>

                  {/* Edit */}
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    style={styles.iconBtn}
                    title="Edit"
                  >
                    <span className="material-symbols-outlined">edit</span>
                  </button>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => deleteItem(item.id)}
                    style={styles.iconBtn}
                    title="Delete"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StreamList;
