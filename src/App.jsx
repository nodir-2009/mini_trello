import { useState } from "react";
import { useBoard } from "./useBoard.js";
import Column from "./Column.jsx";

export default function App() {
  const board = useBoard();
  const [dragId, setDragId] = useState(null);
  const [drop, setDrop] = useState(null);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");

  function addColumn(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    board.addColumn(t);
    setTitle("");
    setAdding(false);
  }

  return (
    <div className="app">
      <header className="top">
        <h1>Doska</h1>
        <button
          className="ghost"
          onClick={() => {
            if (window.confirm("Doska namuna holatiga qaytariladi. Davom etasizmi?")) {
              board.reset();
            }
          }}
        >
          Namuna holatiga qaytarish
        </button>
      </header>

      <main className="board" aria-label="Vazifalar doskasi">
        {board.columns.map((c, i) => (
          <Column
            key={c.id}
            column={c}
            index={i}
            columns={board.columns}
            board={board}
            dragId={dragId}
            setDragId={setDragId}
            drop={drop}
            setDrop={setDrop}
          />
        ))}

        <div className="add-col">
          {adding ? (
            <form onSubmit={addColumn}>
              <label className="sr-only" htmlFor="new-col">
                Yangi ustun nomi
              </label>
              <input
                id="new-col"
                autoFocus
                placeholder="Ustun nomi"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setTitle("");
                    setAdding(false);
                  }
                }}
              />
              <div className="row">
                <button className="primary" type="submit">
                  Ustun qo‘shish
                </button>
                <button type="button" className="ghost" onClick={() => setAdding(false)}>
                  Yopish
                </button>
              </div>
            </form>
          ) : (
            <button className="add" onClick={() => setAdding(true)}>
              + Ustun qo‘shish
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
