import { Fragment, useRef, useState } from "react";
import Card from "./Card.jsx";

export default function Column({
  column,
  index,
  columns,
  board,
  dragId,
  setDragId,
  drop,
  setDrop,
}) {
  const listRef = useRef(null);
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(column.title);
  const [adding, setAdding] = useState(false);
  const [text, setText] = useState("");

  const isTarget = drop?.colId === column.id;
  const visible = column.cards.filter((c) => c.id !== dragId);
  const beforeId = isTarget ? visible[drop.index]?.id : undefined;

  function onDragOver(e) {
    if (!dragId) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const els = [...listRef.current.querySelectorAll("[data-card]")].filter(
      (el) => el.dataset.id !== dragId
    );
    let idx = els.findIndex((el) => {
      const r = el.getBoundingClientRect();
      return e.clientY < r.top + r.height / 2;
    });
    if (idx === -1) idx = els.length;
    if (!drop || drop.colId !== column.id || drop.index !== idx) {
      setDrop({ colId: column.id, index: idx });
    }
  }

  function onDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) setDrop(null);
  }

  function onDrop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain") || dragId;
    if (id && drop?.colId === column.id) board.moveCard(id, column.id, drop.index);
    setDrop(null);
    setDragId(null);
  }

  function saveName(e) {
    e.preventDefault();
    const t = name.trim();
    if (t) board.renameColumn(column.id, t);
    else setName(column.title);
    setRenaming(false);
  }

  function addCard(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    board.addCard(column.id, t);
    setText("");
  }

  function removeColumn() {
    const n = column.cards.length;
    const ok =
      n === 0 ||
      window.confirm(`“${column.title}” ustuni va undagi ${n} ta karta o‘chiriladi. Davom etasizmi?`);
    if (ok) board.removeColumn(column.id);
  }

  return (
    <section
      className={"column" + (isTarget ? " over" : "")}
      data-col={index % 4}
      aria-label={column.title}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <header>
        {renaming ? (
          <form onSubmit={saveName} className="rename">
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={saveName}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setName(column.title);
                  setRenaming(false);
                }
              }}
              aria-label="Ustun nomi"
            />
          </form>
        ) : (
          <h2>
            <button
              className="title"
              onClick={() => {
                setName(column.title);
                setRenaming(true);
              }}
              title="Nomini o‘zgartirish"
            >
              {column.title}
            </button>
          </h2>
        )}
        <span className="count" aria-label={`${column.cards.length} ta karta`}>
          {column.cards.length}
        </span>
        <button
          className="icon"
          onClick={removeColumn}
          aria-label={`Ustunni o‘chirish: ${column.title}`}
          title="Ustunni o‘chirish"
        >
          ×
        </button>
      </header>

      <div className="list" ref={listRef}>
        {column.cards.map((c) => (
          <Fragment key={c.id}>
            {beforeId === c.id && <div className="slot" />}
            <Card
              card={c}
              columnId={column.id}
              columns={columns}
              board={board}
              hidden={c.id === dragId}
              onDragStart={setDragId}
              onDragEnd={() => {
                setDragId(null);
                setDrop(null);
              }}
            />
          </Fragment>
        ))}
        {isTarget && beforeId === undefined && <div className="slot" />}
        {column.cards.length === 0 && !isTarget && (
          <p className="empty">Bu yerga karta tashlang yoki yangisini qo‘shing.</p>
        )}
      </div>

      {adding ? (
        <form className="new-card" onSubmit={addCard}>
          <label className="sr-only" htmlFor={`new-${column.id}`}>
            Yangi karta matni
          </label>
          <textarea
            id={`new-${column.id}`}
            autoFocus
            rows={2}
            placeholder="Vazifa nomi"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) addCard(e);
              if (e.key === "Escape") {
                setText("");
                setAdding(false);
              }
            }}
          />
          <div className="row">
            <button className="primary" type="submit">
              Qo‘shish
            </button>
            <button
              type="button"
              className="ghost"
              onClick={() => {
                setText("");
                setAdding(false);
              }}
            >
              Yopish
            </button>
          </div>
        </form>
      ) : (
        <button className="add" onClick={() => setAdding(true)}>
          + Karta qo‘shish
        </button>
      )}
    </section>
  );
}
