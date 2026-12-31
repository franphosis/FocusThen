import Header from "./components/Header";
import Hero from "./components/Hero";
import Tasks from "./components/Tasks";
import Settings from "./components/Settings/Settings";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";

const App = () => {

  const [focusDuration, setFocusDuration] = useState(() => {
    const savedSettings = localStorage.getItem("focusthen-settings")

    return savedSettings ? JSON.parse(savedSettings).focusDuration : 25;
  });
  const [shortBreakDuration, setShortBreakDuration] = useState(() => {
    const savedSettings = localStorage.getItem("focusthen-settings")

    return savedSettings ? JSON.parse(savedSettings).shortBreakDuration : 5;
  });
  const [longBreakDuration, setLongBreakDuration] = useState(() => {
    const savedSettings = localStorage.getItem("focusthen-settings")

    return savedSettings ? JSON.parse(savedSettings).longBreakDuration : 15;
  });
  const [deepWorkDuration, setDeepWorkDuration] = useState(() => {
    const savedSettings = localStorage.getItem("focusthen-settings")

    return savedSettings ? JSON.parse(savedSettings).deepWorkDuration : 50;
  });
  
  useEffect(() => {
    const settingsValue = {
      focusDuration,
      shortBreakDuration,
      longBreakDuration,
      deepWorkDuration,
    };
    //localStorage.removeItem("focusthen-settings")
    localStorage.setItem("focusthen-settings", JSON.stringify(settingsValue));
  }, [focusDuration, shortBreakDuration, longBreakDuration, deepWorkDuration]);
  

  const [autoStartSessions, setAutoStartSessions] = useState(() => {
    const savedPreferences = localStorage.getItem("focusthen-preferences");

    return savedPreferences ? JSON.parse(savedPreferences).autoStartSessions : false
  });
  const [autoStartBreaks, setAutoStartBreaks] = useState(() => {
    const savedPreferences = localStorage.getItem("focusthen-preferences");

    return savedPreferences ? JSON.parse(savedPreferences).autoStartBreaks : false
  });
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const savedPreferences = localStorage.getItem("focusthen-preferences");

    return savedPreferences ? JSON.parse(savedPreferences).soundEnabled : true
  });
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const savedPreferences = localStorage.getItem("focusthen-preferences");

    return savedPreferences ? JSON.parse(savedPreferences).notificationsEnabled : false
  });
  useEffect(() => {
    const preferences = {
      autoStartSessions,
      autoStartBreaks,
      soundEnabled,
      notificationsEnabled
    }

    localStorage.setItem("focusthen-preferences", JSON.stringify(preferences))
  }, [autoStartSessions, autoStartBreaks, soundEnabled, notificationsEnabled])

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
