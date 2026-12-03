import PropTypes from "prop-types";
import { COLORS, SIGNAL_LABELS, SIGNAL_STYLES } from "./constants";

const BASE_CLASSES =
  "flex min-w-18 flex-col items-center gap-2 rounded-xl px-1 py-2 text-sm text-white sm:min-w-20 sm:px-2";

const BUTTON_CLASSES =
  "cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sky-400 enabled:hover:bg-white/10 disabled:cursor-not-allowed";

const Light = ({
  tlColor = "red",
  isActive = false,
  isDisabled = false,
  onSelect,
}) => {
  const styles = SIGNAL_STYLES[tlColor];

  const content = (
    <>
      <span
        className={`size-16 rounded-full border-3 transition duration-300 motion-reduce:transition-none ${
          isActive
            ? `scale-105 border-white ${styles.active}`
            : `border-transparent ${styles.inactive}`
        }`}
        aria-hidden="true"
      />
      <span className="font-medium">{SIGNAL_LABELS[tlColor]}</span>
      {/* Місце під позначку зарезервоване, щоб макет не «стрибав». */}
      <span
        className={`badge badge-xs sm:badge-sm ${isActive ? "" : "invisible"}`}
      >
        Активний
      </span>
    </>
  );

  // Без onSelect сигнал лише показується (сторінка перегляду).
  if (!onSelect) {
    return <div className={BASE_CLASSES}>{content}</div>;
  }

  return (
    <button
      type="button"
      aria-label={`Сигнал: ${SIGNAL_LABELS[tlColor]}`}
      aria-pressed={isActive}
      disabled={isDisabled}
      onClick={() => onSelect(tlColor)}
      className={`${BASE_CLASSES} ${BUTTON_CLASSES}`}
    >
      {content}
    </button>
  );
};

Light.propTypes = {
  tlColor: PropTypes.oneOf(COLORS),
  isActive: PropTypes.bool,
  isDisabled: PropTypes.bool,
  onSelect: PropTypes.func,
};

export default Light;
