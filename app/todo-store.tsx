import React, { createContext, useContext, useMemo, useState } from "react";

export type TodoItem = {
  id: string;
  title: string;
  done: boolean;
};

type TodoContextValue = {
  items: TodoItem[];
  addTodo: (title: string) => void;
  toggleDone: (id: string) => void;
  getById: (id: string) => TodoItem | undefined;
};

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<TodoItem[]>([
    { id: "1", title: "Buy milk", done: false },
    { id: "2", title: "Finish Lab 2", done: true },
  ]);

  function addTodo(title: string) {
    const t = title.trim();
    if (!t) return;

    const newItem: TodoItem = {
      id: String(Date.now()),
      title: t,
      done: false,
    };

    setItems((prev) => [newItem, ...prev]);
  }

  function toggleDone(id: string) {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  }

  function getById(id: string) {
    return items.find((x) => x.id === id);
  }

  const value = useMemo(() => ({ items, addTodo, toggleDone, getById }), [items]);

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos must be used inside TodoProvider");
  return ctx;
}
