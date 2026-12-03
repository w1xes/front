import PropTypes from "prop-types";
import AsyncStatus from "./AsyncStatus";
import { COLORS, SIGNAL_LABELS } from "./constants";

const SaveSignalPanel = ({ savedSignal, saveStatus, saveError, onSave }) => {
  const isSaving = saveStatus === "loading";
  const savedLabel = SIGNAL_LABELS[savedSignal] ?? "невідомо";

  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h2 className="card-title">Збереження сигналу</h2>
        <p>
          Збережений на сервері сигнал: <strong>{savedLabel}</strong>
        </p>
        <div className="card-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onSave}
            disabled={isSaving}
            aria-busy={isSaving}
          >
            {isSaving ? "Збереження…" : "Зберегти поточний сигнал"}
          </button>
        </div>
        {isSaving && (
          <AsyncStatus variant="loading" title="Збереження сигналу на сервері…">
            Кнопка тимчасово недоступна, поки запит не завершено.
          </AsyncStatus>
        )}
        {saveStatus === "success" && (
          <AsyncStatus
            variant="success"
            title={`Сигнал «${savedLabel}» збережено на сервері.`}
          />
        )}
        {saveStatus === "error" && (
          <AsyncStatus
            variant="error"
            title="Не вдалося підтвердити збереження на сервері."
          >
            {saveError}
          </AsyncStatus>
        )}
      </div>
    </section>
  );
};

SaveSignalPanel.propTypes = {
  savedSignal: PropTypes.oneOf(COLORS),
  saveStatus: PropTypes.oneOf(["idle", "loading", "success", "error"])
    .isRequired,
  saveError: PropTypes.string.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default SaveSignalPanel;
