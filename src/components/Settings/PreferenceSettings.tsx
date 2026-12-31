import SettingToggle from "./SettingToggle";

type PreferenceSettingsProps = {
  autoStartSessions: boolean;
  setAutoStartSessions: React.Dispatch<React.SetStateAction<boolean>>;
  autoStartBreaks: boolean;
  setAutoStartBreaks: React.Dispatch<React.SetStateAction<boolean>>;
  soundEnabled: boolean;
  setSoundEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  notificationsEnabled: boolean;
  onNotificationsChange: (enabled: boolean) => void;
}

export default function PreferenceSettings({autoStartSessions, setAutoStartSessions, autoStartBreaks, setAutoStartBreaks, soundEnabled, setSoundEnabled, notificationsEnabled, onNotificationsChange}: PreferenceSettingsProps) {
  const preferences = [
    {
      title: "Auto-start sessions",
      description: "Automatically begin the next focus session.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-play-icon lucide-play"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /></svg>,
      checked: autoStartSessions,
      onChange: setAutoStartSessions
    },
    {
      title: "Auto-start break",
      description: "Roll into breaks without a tap.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock-icon lucide-clock"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
      checked: autoStartBreaks,
      onChange: setAutoStartBreaks
    },
    {
      title: "Sound",
      description: "Chime when a session ends.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-volume2-icon lucide-volume-2"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>,
      checked: soundEnabled,
      onChange: setSoundEnabled
    },
    {
      title: "Notifications",
      description: "Desktop alerts between sessions.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell-off-icon lucide-bell-off"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742"/><path d="m2 2 20 20"/><path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05"/></svg>,
      checked: notificationsEnabled,
      onChange: onNotificationsChange
    }
  ];
  return (
    <>
    {preferences.map((preference) => (
    <SettingToggle
      key={preference.title}
      title={preference.title}
      description={preference.description}
      icon={preference.icon}
      checked={preference.checked}
      onChange={preference.onChange}
    >
    </SettingToggle>
    ))}
    </>
  );
}
