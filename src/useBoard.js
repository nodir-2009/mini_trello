import { useEffect, useState } from "react";

const KEY = "doska:v1";
export const TAGS = ["blue", "amber", "green", "rose"];
export const TAG_NAMES = {
  blue: "Ko‘k",
  amber: "Sariq",
  green: "Yashil",
  rose: "Qizil",
};

const uid = () => Math.random().toString(36).slice(2, 9);

const seed = () => ({
  columns: [
    {
      id: uid(),
      title: "Rejada",
      cards: [
        { id: uid(), title: "Loyiha talablarini yozib chiqish", tag: "blue" },
        { id: uid(), title: "Dizayn maketini tayyorlash", tag: "amber" },
      ],
    },
    {
      id: uid(),
      title: "Jarayonda",
      cards: [{ id: uid(), title: "Docker image yig‘ish", tag: "green" }],
    },
    { id: uid(), title: "Tayyor", cards: [] },
  ],
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && Array.isArray(data.columns)) return data;
    }
  } catch {
    /* buzilgan ma’lumot — namunaga qaytamiz */
  }
  return seed();
}

export function useBoard() {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* xotira to‘lgan yoki o‘chirilgan */
    }
  }, [state]);

  const mapCol = (id, fn) => (s) => ({
    ...s,
    columns: s.columns.map((c) => (c.id === id ? fn(c) : c)),
  });

  return {
    columns: state.columns,

    addColumn: (title) =>
      setState((s) => ({
        ...s,
        columns: [...s.columns, { id: uid(), title, cards: [] }],
      })),

    renameColumn: (id, title) =>
      setState(mapCol(id, (c) => ({ ...c, title }))),

    removeColumn: (id) =>
      setState((s) => ({
        ...s,
        columns: s.columns.filter((c) => c.id !== id),
      })),

    addCard: (colId, title) =>
      setState(
        mapCol(colId, (c) => ({
          ...c,
          cards: [...c.cards, { id: uid(), title, tag: "blue" }],
        }))
      ),

    updateCard: (cardId, patch) =>
      setState((s) => ({
        ...s,
        columns: s.columns.map((c) => ({
          ...c,
          cards: c.cards.map((k) => (k.id === cardId ? { ...k, ...patch } : k)),
        })),
      })),

    removeCard: (cardId) =>
      setState((s) => ({
        ...s,
        columns: s.columns.map((c) => ({
          ...c,
          cards: c.cards.filter((k) => k.id !== cardId),
        })),
      })),

    // index — kartani olib tashlagandan keyingi ro‘yxatdagi joy
    moveCard: (cardId, toId, index) =>
      setState((s) => {
        let card = null;
        const cols = s.columns.map((c) => {
          const found = c.cards.find((k) => k.id === cardId);
          if (!found) return c;
          card = found;
          return { ...c, cards: c.cards.filter((k) => k.id !== cardId) };
        });
        if (!card) return s;
        return {
          ...s,
          columns: cols.map((c) => {
            if (c.id !== toId) return c;
            const cards = [...c.cards];
            cards.splice(Math.min(index, cards.length), 0, card);
            return { ...c, cards };
          }),
        };
      }),

    reset: () => setState(seed()),
  };
}
