type SettingToggleProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  checked: boolean;
  onChange: (enabled: boolean) => void;
}

export default function SettingToggle({title, description, icon, checked, onChange}: SettingToggleProps) {
  return (
    <div className="mt-6 space-y-3">
      <div className="flex items-center rounded-2xl border border-white/10 p-4">
        <div className="mr-3 flex size-10 shrink-0 items-center justify-center rounded-full bg-white/5">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-base text-text">{title}</p>
          <p className="text-sm leading-tight text-text-muted">
            {description}
          </p>
        </div>

        <button
          onClick={() => onChange(!checked)}
          className={`ml-3 h-5 w-9 shrink-0 rounded-full transition-colors duration-200 ${checked ? "bg-secondary" : "bg-white/10"}`}
          aria-label="Toggle sound"
        >
          <span className={checked === false ? "ml-auto block size-4 rounded-full bg-white translate-x-[-18px]" : "ml-auto block size-4 rounded-full bg-white"} />
        </button>
      </div>
    </div>
  );
}
