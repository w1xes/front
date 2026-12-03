export const COLORS = ["red", "yellow", "green"];
export const PHASES = ["red", "yellow", "green", "yellow"];
export const PHASE_DURATION_MS = 1500;

export const SIGNAL_LABELS = {
  red: "Червоний",
  yellow: "Жовтий",
  green: "Зелений",
};

// Повні рядки класів: Tailwind знаходить їх у вихідному коді лише в такому вигляді.
export const SIGNAL_STYLES = {
  red: {
    active: "bg-red-500 shadow-lg shadow-red-500/60",
    inactive: "bg-red-950",
    dot: "bg-red-500",
  },
  yellow: {
    active: "bg-yellow-400 shadow-lg shadow-yellow-400/60",
    inactive: "bg-yellow-950",
    dot: "bg-yellow-400",
  },
  green: {
    active: "bg-green-500 shadow-lg shadow-green-500/60",
    inactive: "bg-green-950",
    dot: "bg-green-500",
  },
};

export const ORIENTATION_LABELS = {
  vertical: "Вертикальна",
  horizontal: "Горизонтальна",
};

export const F1_PHASE_DURATION_MS = 10000;

export const F1_SIGNAL_LABELS = {
  stop: "Стоп",
  start: "Старт",
};
