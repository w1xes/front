import PropTypes from "prop-types";
import AsyncStatus from "./AsyncStatus";

// Показує стан початкового завантаження; вміст з'являється лише після успіху.
const ServerLoadGate = ({ loadStatus, loadError, onRetry, children }) => {
  if (loadStatus === "loading") {
    return (
      <AsyncStatus variant="loading" title="Завантаження даних світлофора…" />
    );
  }

  if (loadStatus === "error") {
    return (
      <AsyncStatus
        variant="error"
        title="Не вдалося завантажити збережений серверний стан."
        action={
          <button type="button" className="btn btn-sm" onClick={onRetry}>
            Повторити
          </button>
        }
      >
        {loadError}
      </AsyncStatus>
    );
  }

  return children;
};

ServerLoadGate.propTypes = {
  loadStatus: PropTypes.oneOf(["loading", "success", "error"]).isRequired,
  loadError: PropTypes.string.isRequired,
  onRetry: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default ServerLoadGate;
