import Header from "./components/Header";
import Hero from "./components/Hero";
import Tasks from "./components/Tasks";
import Settings from "./components/Settings/Settings";
import Footer from "./components/Footer";
import { useState } from "react";

const App = () => {
  const [focusDuration, setFocusDuration] = useState(0.05);
  const [shortBreakDuration, setShortBreakDuration] = useState(0.05);
  const [longBreakDuration, setLongBreakDuration] = useState(0.05);
  const [deepWorkDuration, setDeepWorkDuration] = useState(50);

  const [autoStartSessions, setAutoStartSessions] = useState(true);
  const [autoStartBreaks, setAutoStartBreaks] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  function notification(enabled: boolean) {
    if (!enabled) {
      setNotificationsEnabled(false)
      return;
    } else {
      if (!("Notification" in window)) {
        alert(
          "Este navegador no es compatible con las notificaciones de escritorio",
        );
      } else if (Notification.permission === "granted") {
        setNotificationsEnabled(true)
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(function (permission) {
          if (permission === "granted") {
            setNotificationsEnabled(true)
          } else {
            setNotificationsEnabled(false)
          }
        })
      }
    }
  }

  return (
    <>
      <Header></Header>
      <main className="mx-auto w-full max-w-7xl px-4">
        <div className="grid min-w-0 gap-6 lg:grid-cols-2">
          <Hero
            focusDuration={focusDuration}
            shortBreakDuration={shortBreakDuration}
            longBreakDuration={longBreakDuration}
            deepWorkDuration={deepWorkDuration}
            autoStartSessions={autoStartSessions}
            setAutoStartSessions={setAutoStartSessions}
            autoStartBreaks={autoStartBreaks}
            setAutoStartBreaks={setAutoStartBreaks}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            notificationsEnabled={notificationsEnabled}
          />
          <Tasks />
          <Settings
            focusDuration={focusDuration}
            setFocusDuration={setFocusDuration}
            shortBreakDuration={shortBreakDuration}
            setShortBreakDuration={setShortBreakDuration}
            longBreakDuration={longBreakDuration}
            setLongBreakDuration={setLongBreakDuration}
            deepWorkDuration={deepWorkDuration}
            setDeepWorkDuration={setDeepWorkDuration}
            autoStartSessions={autoStartSessions}
            setAutoStartSessions={setAutoStartSessions}
            autoStartBreaks={autoStartBreaks}
            setAutoStartBreaks={setAutoStartBreaks}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            notificationsEnabled={notificationsEnabled}
            onNotificationsChange={notification}
          />
        </div>
        <article></article>
      </main>
      <Footer></Footer>
    </>
  );
};

export default App;
