"use client";

import * as React from "react";
import type { ToastProps } from "@/components/ui/toast";

const TOAST_LIMIT = 4;
const TOAST_REMOVE_DELAY = 4000;

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
};

const listeners: Array<(state: State) => void> = [];
let memoryState: State = { toasts: [] };

interface State {
  toasts: ToasterToast[];
}

function dispatch(action: { type: string; toast?: ToasterToast; toastId?: string }) {
  switch (action.type) {
    case "ADD":
      memoryState = { toasts: [action.toast!, ...memoryState.toasts].slice(0, TOAST_LIMIT) };
      break;
    case "DISMISS":
      memoryState = {
        toasts: memoryState.toasts.map((t) =>
          t.id === action.toastId ? { ...t, open: false } : t,
        ),
      };
      break;
    case "REMOVE":
      memoryState = { toasts: memoryState.toasts.filter((t) => t.id !== action.toastId) };
      break;
  }
  listeners.forEach((l) => l(memoryState));
}

function genId() {
  return Math.random().toString(36).slice(2, 9);
}

export function toast(props: Omit<ToasterToast, "id">) {
  const id = genId();
  const t: ToasterToast = {
    id,
    open: true,
    onOpenChange: (open) => !open && dispatch({ type: "DISMISS", toastId: id }),
    ...props,
  };
  dispatch({ type: "ADD", toast: t });
  setTimeout(() => dispatch({ type: "REMOVE", toastId: id }), TOAST_REMOVE_DELAY);
  return { id };
}

export function useToast() {
  const [state, setState] = React.useState<State>(memoryState);
  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const idx = listeners.indexOf(setState);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }, []);
  return { ...state, toast };
}
