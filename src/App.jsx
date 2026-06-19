import { useEffect, useMemo, useRef, useState } from "react";
import ItemForm from "./components/ItemForm.jsx";
import ItemList from "./components/ItemList.jsx";

const STORAGE_KEY = "assignment9-3d-crud-items";

function createId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const starterItems = [
  {
    id: createId(),
    name: "Aurora Task Board",
    category: "Task",
    priority: "High",
    note: "Finish React hooks assignment with polished CRUD flows.",
    createdAt: new Date().toISOString()
  },
  {
    id: createId(),
    name: "Nova Headphones",
    category: "Product",
    priority: "Medium",
    note: "Add product details, edit them, and keep state lifted in App.",
    createdAt: new Date().toISOString()
  },
  {
    id: createId(),
    name: "Aryan Sharma",
    category: "User",
    priority: "Low",
    note: "Reusable components make the interface easier to maintain.",
    createdAt: new Date().toISOString()
  }
];

function loadInitialItems() {
  try {
    const savedItems = localStorage.getItem(STORAGE_KEY);
    const parsedItems = savedItems ? JSON.parse(savedItems) : starterItems;
    return Array.isArray(parsedItems) ? parsedItems : starterItems;
  } catch {
    return starterItems;
  }
}

export default function App() {
  const [items, setItems] = useState(loadInitialItems);
  const [editingItem, setEditingItem] = useState(null);
  const [filter, setFilter] = useState("All");
  const [statusMessage, setStatusMessage] = useState("Ready to manage items.");
  const formFocusRef = useRef(null);

  useEffect(() => {
    formFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      setStatusMessage("Local saving is blocked, but CRUD still works.");
      return;
    }
    setStatusMessage(`${items.length} item${items.length === 1 ? "" : "s"} synced locally.`);
  }, [items]);

  const filteredItems = useMemo(() => {
    if (filter === "All") {
      return items;
    }

    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  const stats = useMemo(() => {
    return {
      total: items.length,
      users: items.filter((item) => item.category === "User").length,
      products: items.filter((item) => item.category === "Product").length,
      tasks: items.filter((item) => item.category === "Task").length
    };
  }, [items]);

  function handleSave(itemData) {
    if (editingItem) {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === editingItem.id ? { ...editingItem, ...itemData } : item
        )
      );
      setEditingItem(null);
      return;
    }

    setItems((currentItems) => [
      {
        id: createId(),
        ...itemData,
        createdAt: new Date().toISOString()
      },
      ...currentItems
    ]);
  }

  function handleDelete(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
    if (editingItem?.id === id) {
      setEditingItem(null);
    }
  }

  function handleEdit(item) {
    setEditingItem(item);
    requestAnimationFrame(() => formFocusRef.current?.focus());
  }

  function handleCancelEdit() {
    setEditingItem(null);
    requestAnimationFrame(() => formFocusRef.current?.focus());
  }

  return (
    <main className="app-shell">
      <section className="command-deck" aria-label="CRUD application dashboard">
        <div className="deck-glow deck-glow-one" />
        <div className="deck-glow deck-glow-two" />

        <header className="hero-panel">
          <div>
            <p className="eyebrow">React Hooks CRUD</p>
            <h1>3D Control Desk</h1>
            <p className="subtitle">
              Create, read, update, and delete users, products, and tasks with lifted
              state, reusable controls, controlled fields, and one ref-powered input.
            </p>
          </div>

          <div className="holo-cube" aria-hidden="true">
            <span className="cube-face cube-front" />
            <span className="cube-face cube-back" />
            <span className="cube-face cube-right" />
            <span className="cube-face cube-left" />
            <span className="cube-face cube-top" />
            <span className="cube-face cube-bottom" />
          </div>
        </header>

        <section className="stats-grid" aria-label="Item totals">
          <div className="stat-tile">
            <span>Total</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="stat-tile">
            <span>Users</span>
            <strong>{stats.users}</strong>
          </div>
          <div className="stat-tile">
            <span>Products</span>
            <strong>{stats.products}</strong>
          </div>
          <div className="stat-tile">
            <span>Tasks</span>
            <strong>{stats.tasks}</strong>
          </div>
        </section>

        <section className="workspace-grid">
          <ItemForm
            editingItem={editingItem}
            focusRef={formFocusRef}
            onCancelEdit={handleCancelEdit}
            onSave={handleSave}
          />

          <ItemList
            filter={filter}
            items={filteredItems}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onFilterChange={setFilter}
            statusMessage={statusMessage}
          />
        </section>
      </section>
    </main>
  );
}
