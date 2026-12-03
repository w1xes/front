import SaveSignalPanel from "../components/SaveSignalPanel";
import ServerLoadGate from "../components/ServerLoadGate";
import TrafficControls from "../components/TrafficControls";
import TrafficLights from "../components/TrafficLights";
import { useTrafficLights } from "../context/useTrafficLights";

function ControlPage() {
  const {
    currentSignal,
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
      <h1 className="text-3xl font-bold">Керування</h1>
      <ServerLoadGate
        loadStatus={loadStatus}
        loadError={loadError}
        onRetry={reloadTrafficLights}
      >
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <TrafficLights
            currentSignal={currentSignal}
            orientation={orientation}
            isDisabled={isAutomatic}
            onSelectSignal={selectSignal}
          />
          <div className="flex min-w-0 flex-col gap-6">
            <TrafficControls
              isAutomatic={isAutomatic}
              orientation={orientation}
              onStartAutomatic={startAutomatic}
              onStopAutomatic={stopAutomatic}
              onToggleOrientation={toggleOrientation}
            />
            <SaveSignalPanel
              savedSignal={savedSignal}
              saveStatus={saveStatus}
              saveError={saveError}
              onSave={saveCurrentSignal}
            />
          </div>
        </div>
      </ServerLoadGate>
    </>
  );
}

export default ControlPage;
