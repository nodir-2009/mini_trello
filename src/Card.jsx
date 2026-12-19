import { useState } from "react";
import { TAGS, TAG_NAMES } from "./useBoard.js";

export default function Card({
  card,
  columnId,
  columns,
  board,
  hidden,
  onDragStart,
  onDragEnd,
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(card.title);
  const [tag, setTag] = useState(card.tag);
  const [target, setTarget] = useState(columnId);

  function open() {
    setTitle(card.title);
    setTag(card.tag);
    setTarget(columnId);
    setEditing(true);
  }

  function save(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    board.updateCard(card.id, { title: t, tag });
    if (target !== columnId) board.moveCard(card.id, target, Infinity);
    setEditing(false);
  }

  if (editing) {
    return (
      <form className="card editing" data-tag={tag} onSubmit={save}>
        <label className="sr-only" htmlFor={`t-${card.id}`}>
          Karta matni
        </label>
        <textarea
          id={`t-${card.id}`}
          autoFocus
          rows={3}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) save(e);
            if (e.key === "Escape") setEditing(false);
          }}
        />
        <fieldset className="tags">
          <legend className="sr-only">Rang belgisi</legend>
          {TAGS.map((t) => (
            <label key={t} className="swatch" data-tag={t} title={TAG_NAMES[t]}>
              <input
                type="radio"
                name={`tag-${card.id}`}
                checked={tag === t}
                onChange={() => setTag(t)}
              />
              <span />
              <span className="sr-only">{TAG_NAMES[t]}</span>
            </label>
          ))}
        </fieldset>
        <label className="move">
          Ustun
          <select value={target} onChange={(e) => setTarget(e.target.value)}>
            {columns.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
        <div className="row">
          <button className="primary" type="submit">
            Saqlash
          </button>
          <button type="button" className="ghost" onClick={() => setEditing(false)}>
            Bekor qilish
          </button>
          <button
            type="button"
            className="danger"
            onClick={() => board.removeCard(card.id)}
          >
            O‘chirish
          </button>
        </div>
      </form>
    );
  }

  return (
    <div
      className={"card" + (hidden ? " is-dragging" : "")}
      data-card
      data-id={card.id}
      data-tag={card.tag}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", card.id);
        e.dataTransfer.effectAllowed = "move";
        // brauzer “drag image” ni olib bo‘lgach kartani yashiramiz
        setTimeout(() => onDragStart(card.id), 0);
      }}
      onDragEnd={onDragEnd}
    >
      <p>{card.title}</p>
      <button className="edit" onClick={open} aria-label={`Tahrirlash: ${card.title}`}>
        Tahrirlash
      </button>
    </div>
  );
}
