// SRS 2.3 – List Creation and Management
// SRS 3.1 – UI Requirements

import { useEffect, useMemo, useState } from "react";
import "./StreamList.css";

const STORAGE_KEY = "streamlist_items";

function StreamList() {
  // Load from localStorage once
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all");

  // Save whenever items changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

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
    setInput("");
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditText("");
    }
  };

  const toggleComplete = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  const saveEdit = (id) => {
    const next = editText.trim();
    if (!next) return;

    setItems(items.map((item) => (item.id === id ? { ...item, text: next } : item)));
    setEditingId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (filter === "active") return !item.completed;
      if (filter === "completed") return item.completed;
      return true;
    });
  }, [items, filter]);

  return (
    <div className="lists-page">
      <h1>StreamList</h1>

      <div className="saved-streams-label">User’s Saved Streams</div>

      <div className="flow-box">
        User Flow: View saved streams → Select stream → Watch or Add to Cart
      </div>

      {/* Add Item (rubric) */}
      <form onSubmit={handleSubmit} className="add-form">
        <input
          type="text"
          value={input}
          placeholder="Enter a movie or show"
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="icon-btn" title="Add">
          <span className="material-symbols-outlined">add</span>
        </button>
      </form>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")} className="filter-btn">
          All
        </button>
        <button onClick={() => setFilter("active")} className="filter-btn">
          Active
        </button>
        <button onClick={() => setFilter("completed")} className="filter-btn">
          Completed
        </button>
      </div>

      {/* Wireframe card grid */}
      <div className="grid">
        {filteredItems.slice(0, 8).map((item) => (
          <div key={item.id} className="stream-card">
            <div className="thumb">THUMBNAIL</div>
            <div className="card-lines">
              <div className={`line ${item.completed ? "done" : ""}`}>{item.text}</div>
              <div className="line muted">Saved stream item</div>
            </div>

            <div className="card-actions">
              <button
                className="watch"
                onClick={() => alert("Player page placeholder (SRS 2.4).")}
              >
                WATCH
              </button>

              <button
                className="small-icon"
                onClick={() => toggleComplete(item.id)}
                title="Complete"
              >
                <span className="material-symbols-outlined">
                  {item.completed ? "undo" : "task_alt"}
                </span>
              </button>

              <button
                className="small-icon"
                onClick={() => startEdit(item)}
                title="Edit"
              >
                <span className="material-symbols-outlined">edit</span>
              </button>

              <button
                className="small-icon"
                onClick={() => deleteItem(item.id)}
                title="Delete"
              >
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>

            {/* Inline edit row */}
            {editingId === item.id && (
              <div className="edit-row">
                <input value={editText} onChange={(e) => setEditText(e.target.value)} />
                <button onClick={() => saveEdit(item.id)} title="Save">
                  <span className="material-symbols-outlined">check</span>
                </button>
                <button onClick={cancelEdit} title="Cancel">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <div className="empty-state">
          <div className="tv">📺</div>
          <div className="empty-text">No saved streams yet</div>
          <button className="browse-btn" onClick={() => alert("Go to Movies/Browse page.")}>
            BROWSE
          </button>
        </div>
      )}
    </div>
  );
}

export default StreamList;
