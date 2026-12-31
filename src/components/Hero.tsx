import { useEffect, useState } from "react";
import alarmSound from "../assets/alarm1.mp3"

type durationValues = {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  deepWorkDuration: number;
  autoStartSessions: boolean;
  setAutoStartSessions: React.Dispatch<React.SetStateAction<boolean>>;
  autoStartBreaks: boolean;
  setAutoStartBreaks: React.Dispatch<React.SetStateAction<boolean>>;
  soundEnabled: boolean;
  setSoundEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  notificationsEnabled: boolean;
};

export default function Hero({
  focusDuration,
  shortBreakDuration,
  longBreakDuration,
  deepWorkDuration,
  autoStartSessions, 
  autoStartBreaks, 
  soundEnabled, 
  notificationsEnabled, 
}: durationValues) {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  useEffect(() => {
    if (isRunning) {
      const intervaloId = setInterval(() => {
        setTimeLeft((previous) => {
          if (previous <= 0) {
            clearInterval(intervaloId);
            return 0;
          }
          return previous - 1;
        });
      }, 1000);

      return () => {
        clearInterval(intervaloId);
      };
    }
  }, [isRunning]);

  function toggleTimer() {
    setIsRunning(!isRunning);
  }

  function resetTimer() {
    setTimeLeft(25 * 60);
    setIsRunning(false);
  }

  function addTime() {
    setTimeLeft((previous) => previous + 30);
  }

  function padStart(value: number) {
    return String(value).padStart(2, "0");
  }

  type Mode = "focus" | "shortBreak" | "longBreak" | "deepWork"
  const [selectedMode, setSelectedMode] = useState(() => {
    const savedSelectedMode = localStorage.getItem("focusthen-selectedmode");

    return savedSelectedMode ? JSON.parse(savedSelectedMode) : "focus";
  });
  useEffect(() => {
    localStorage.setItem("focusthen-selectedmode", JSON.stringify(selectedMode))
  }, [selectedMode])

  function getDuration() {
    if (selectedMode === "focus") {
      return focusDuration;
    }

    if (selectedMode === "shortBreak") {
      return shortBreakDuration;
    }

    if (selectedMode === "longBreak") {
      return longBreakDuration;
    }

    if (selectedMode === "deepWork") {
      return deepWorkDuration;
    }

    return focusDuration;
  }

  useEffect(() => {
    const duration = getDuration();
    setTimeLeft(duration * 60);
  }, [
    selectedMode,
    focusDuration,
    shortBreakDuration,
    longBreakDuration,
    deepWorkDuration,
  ]);

  const [pomodoroCount, setPomodoroCount] = useState(0)
  const nextCount = pomodoroCount + 1;

  useEffect(() => {
    if (timeLeft === 0) {
      setIsRunning(false)
      if (notificationsEnabled && Notification.permission === "granted") {
        if (selectedMode === "focus") {
          new Notification("FocusThen", {
            body: "Focus session completed! Time for a break.",
          });
        } else if (selectedMode === "shortBreak") {
          new Notification("FocusThen", {
            body: "Back to focus!",
          });

        } else if (selectedMode === "longBreak") {
          new Notification("FocusThen", {
            body: "Ready for another session!",
          });
        } else if (selectedMode === "deepWork") {
          new Notification("FocusThen", {
            body: "Deep Work completed!",
          });
        }
      }

      if (selectedMode === "focus") {
        setSelectedMode("shortBreak");
        setTimeLeft(shortBreakDuration * 60)
        setPomodoroCount(nextCount)
        if (nextCount === 4) {
          setSelectedMode("longBreak")
          setPomodoroCount(0)
        }
        if (autoStartBreaks) {
          setIsRunning(true);
        } 
      }
      
      if (selectedMode === "shortBreak") {
        setSelectedMode("focus")
        setTimeLeft(focusDuration * 60)
          if (autoStartSessions) {
            setIsRunning(true);
          }
      }

      if (selectedMode === "longBreak") {
        setSelectedMode("focus")
        setTimeLeft(focusDuration * 60)
          if (autoStartSessions) {
            setIsRunning(true);
        }
      }

      if (soundEnabled) {
        const alarm1 = new Audio(alarmSound)
        alarm1.play()
      }
    }
  }, [timeLeft, selectedMode, autoStartBreaks, autoStartSessions])

  return (
    <section className="min-w-0 w-full mx-auto max-w-lg px-1 mb-6">
      <div className="w-full rounded-full p-6 bg-surface md:p-12">
        <div className="flex flex-wrap justify-center gap-2 mb-6 md:mb-8">
          <button
            onClick={() => {
              setIsRunning(false);
              setSelectedMode("focus");
            }}
            className={
              selectedMode === "focus"
                ? "px-3 py-2 rounded-2xl text-white-900 text-xs transition-colors bg-[#403e57] md:text-sm"
                : "px-3 py-2 rounded-2xl text-text-muted text-xs transition-colors hover:bg-[#403e57] md:text-sm"
            }
          >
            Focus duration
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setSelectedMode("shortBreak");
            }}
            className={
              selectedMode === "shortBreak"
                ? "px-3 py-2 rounded-2xl text-white-900 text-xs transition-colors bg-[#403e57] md:text-sm"
                : "px-3 py-2 rounded-2xl text-text-muted text-xs transition-colors hover:bg-[#403e57] md:text-sm"
            }
          >
            Short Break
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setSelectedMode("longBreak");
            }}
            className={
              selectedMode === "longBreak"
                ? "px-3 py-2 rounded-2xl text-white-900 text-xs transition-colors bg-[#403e57] md:text-sm"
                : "px-3 py-2 rounded-2xl text-text-muted text-xs transition-colors hover:bg-[#403e57] md:text-sm"
            }
          >
            Long Break
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setSelectedMode("deepWork");
            }}
            className={
              selectedMode === "deepWork"
                ? "px-3 py-2 rounded-2xl text-white-900 text-xs transition-colors bg-[#403e57] md:text-sm"
                : "px-3 py-2 rounded-2xl text-text-muted text-xs transition-colors hover:bg-[#403e57] md:text-sm"
            }
          >
            Deep Work
          </button>
        </div>
        <h1 className="text-center mb-4 text-7xl tracking-wide md:text-8xl mb-8">
          <b>{`${padStart(minutes)}:${padStart(seconds)}`}</b>
        </h1>
        <div className="flex items-center justify-center gap-2 mb-2 cursor-pointer md:mb-4">
          <button onClick={resetTimer}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
          </button>
          <button
            className="flex justify-center items-center w-48 py-2 rounded-xl text-xl text-zinc-950 bg-secondary md:text-2xl"
            onClick={toggleTimer}
          >
            <b>{isRunning ? "Pause" : "Start"}</b>
          </button>
          <button
            onClick={addTime}
            className="flex items-center transition duration-300 hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-plus-icon lucide-plus size-5"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            <span>30s</span>
          </button>
        </div>
      </div>
    </section>
  );
}
