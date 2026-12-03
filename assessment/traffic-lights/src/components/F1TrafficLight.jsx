import PropTypes from "prop-types";
import { F1_SIGNAL_LABELS, SIGNAL_STYLES } from "./constants";

const F1_LAMPS = [
  { signal: "stop", styles: SIGNAL_STYLES.red },
  { signal: "start", styles: SIGNAL_STYLES.green },
];

const F1TrafficLight = ({ signal }) => (
  <div className="flex flex-col items-center gap-3">
    <div
      className="flex gap-4 rounded-2xl bg-slate-800 p-4 shadow-lg"
      aria-hidden="true"
    >
      {F1_LAMPS.map(({ signal: lamp, styles }) => (
        <div
          key={lamp}
          className="flex min-w-20 flex-col items-center gap-2 text-sm text-white"
        >
          <span
            className={`size-16 rounded-full border-3 transition duration-300 motion-reduce:transition-none ${
              lamp === signal
                ? `scale-105 border-white ${styles.active}`
                : `border-transparent ${styles.inactive}`
            }`}
          />
          <span className="font-medium">{F1_SIGNAL_LABELS[lamp]}</span>
          <span
            className={`badge badge-sm ${lamp === signal ? "" : "invisible"}`}
          >
            Активний
          </span>
        </div>
      ))}
    </div>
    <p role="status">
      Стан F1: <strong>{F1_SIGNAL_LABELS[signal]}</strong>
    </p>
  </div>
);

F1TrafficLight.propTypes = {
  signal: PropTypes.oneOf(Object.keys(F1_SIGNAL_LABELS)).isRequired,
};

export default F1TrafficLight;
