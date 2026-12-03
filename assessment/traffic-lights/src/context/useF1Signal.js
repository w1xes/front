import { useEffect, useState } from "react";
import { F1_PHASE_DURATION_MS } from "../components/constants";

const toggle = (signal) => (signal === "stop" ? "start" : "stop");

export function useF1Signal(isLocked) {
  const [f1Signal, setF1Signal] = useState("stop");
  const [timerRun, setTimerRun] = useState(0);

  // Зелений авто-сигнал примусово тримає «Стоп». Стан виправляється ще під час
  // відтворення, тому на екрані не буває одночасно зеленого авто і «Старту».
  if (isLocked && f1Signal !== "stop") {
    setF1Signal("stop");
  }

  // Годинник F1 іде постійно: перемикання, що припало на зелений авто-сигнал,
  // одразу скасовується правилом вище.
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setF1Signal(toggle);
    }, F1_PHASE_DURATION_MS);

    return () => window.clearInterval(intervalId);
  }, [timerRun]);

  const toggleF1Signal = () => {
    if (isLocked) {
      return;
    }

    setF1Signal(toggle);
    // Після ручної зміни відлік 10 секунд починається заново.
    setTimerRun((previous) => previous + 1);
  };

  return { f1Signal, toggleF1Signal };
}
