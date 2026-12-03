import AsyncStatus from "../components/AsyncStatus";
import SaveSignalPanel from "../components/SaveSignalPanel";
import TrafficLights from "../components/TrafficLights";
import { useTrafficLights } from "../context/useTrafficLights";

function TrafficLightPage() {
  const {
    currentSignal,
    clickCounters,
    totalClicks,
    orientation,
    isAutomatic,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    serverTrafficLights,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    reloadTrafficLights,
    saveCurrentSignal,
  } = useTrafficLights();

  const savedSignal = serverTrafficLights.find(
    ({ id }) => id === "main",
  )?.currentSignal;

  return (
    <>
      <h1 className="text-3xl font-bold">Світлофор</h1>
      {loadStatus === "loading" && (
        <AsyncStatus variant="loading" title="Завантаження даних світлофора…" />
      )}
      {loadStatus === "error" && (
        <AsyncStatus
          variant="error"
          title="Не вдалося завантажити збережений серверний стан."
          action={
            <button
              type="button"
              className="btn btn-sm"
              onClick={reloadTrafficLights}
            >
              Повторити
            </button>
          }
        >
          {loadError}
        </AsyncStatus>
      )}
      {loadStatus === "success" && (
        <TrafficLights
          currentSignal={currentSignal}
          clickCounters={clickCounters}
          totalClicks={totalClicks}
          orientation={orientation}
          isAutomatic={isAutomatic}
          onSelectSignal={selectSignal}
          onStartAutomatic={startAutomatic}
          onStopAutomatic={stopAutomatic}
          onToggleOrientation={toggleOrientation}
        >
          <SaveSignalPanel
            savedSignal={savedSignal}
            saveStatus={saveStatus}
            saveError={saveError}
            onSave={saveCurrentSignal}
          />
        </TrafficLights>
      )}
    </>
  );
}

export default TrafficLightPage;
