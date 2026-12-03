import PropTypes from "prop-types";
import Light from "./Light";
import { COLORS } from "./constants";

const PANEL_LAYOUTS = {
  horizontal: "flex-row",
  vertical: "flex-col",
};

const TrafficLights = ({
  currentSignal,
  orientation,
  isDisabled = false,
  onSelectSignal,
}) => (
  <section className="card bg-base-100 shadow-sm">
    <div className="card-body items-center gap-4 px-3 sm:px-6">
      <h2 className="card-title">Сигнали</h2>
      <div
        className={`flex w-fit max-w-full gap-1 rounded-2xl bg-slate-800 p-2 shadow-lg sm:gap-2 sm:p-3 ${PANEL_LAYOUTS[orientation]}`}
        role="group"
        aria-label="Світлофор"
      >
        {COLORS.map((color) => (
          <Light
            key={color}
            tlColor={color}
            isActive={color === currentSignal}
            isDisabled={isDisabled}
            onSelect={onSelectSignal}
          />
        ))}
      </div>
    </div>
  </section>
);

TrafficLights.propTypes = {
  currentSignal: PropTypes.oneOf(COLORS).isRequired,
  orientation: PropTypes.oneOf(["horizontal", "vertical"]).isRequired,
  isDisabled: PropTypes.bool,
  onSelectSignal: PropTypes.func,
};

export default TrafficLights;
