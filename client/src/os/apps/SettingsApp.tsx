import { useState } from "react";
import { Monitor, Moon, Sun, Image as ImageIcon } from "lucide-react";
import { useOS } from "../store";

export default function SettingsApp() {
  const os = useOS();
  const [url, setUrl] = useState(os.wallpaper);
  return (
    <div className="h-full flex bg-[#f3f3f3] text-[#1b1b1f] text-[13px]">
      <aside className="hidden sm:block w-48 p-3 space-y-0.5">
        <div className="font-semibold px-2 mb-3">Settings</div>
        {["System", "Personalization", "Apps", "Accounts"].map((n) => (
          <div key={n} className={`px-2 py-1.5 rounded flex items-center gap-2 ${n === "Personalization" ? "bg-black/5 font-medium" : "opacity-70"}`}>
            <Monitor size={14} /> {n}
          </div>
        ))}
      </aside>
      <main className="flex-1 overflow-auto p-6 space-y-3">
        <h2 className="text-[26px] font-semibold" style={{ fontFamily: "inherit" }}>Personalization</h2>
        <div className="bg-white rounded-md border border-black/5 p-4 flex items-center gap-4">
          {os.theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
          <div className="flex-1">
            <div className="font-medium">Choose your mode</div>
            <div className="opacity-60 text-[12px]">Change the colors of the taskbar and start menu</div>
          </div>
          <select className="border border-black/15 rounded px-2 py-1 bg-white" value={os.theme} onChange={(e) => os.setTheme(e.target.value as "dark" | "light")}>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </div>
        <div className="bg-white rounded-md border border-black/5 p-4">
          <div className="flex items-center gap-4">
            <ImageIcon size={18} />
            <div className="flex-1">
              <div className="font-medium">Background</div>
              <div className="opacity-60 text-[12px]">Paste an image URL, or leave empty for the default</div>
            </div>
          </div>
          <form
            className="flex gap-2 mt-3"
            onSubmit={(e) => {
              e.preventDefault();
              os.setWallpaper(url.trim());
            }}
          >
            <input className="flex-1 border border-black/15 rounded px-2 py-1.5" placeholder="https://…/wallpaper.jpg" value={url} onChange={(e) => setUrl(e.target.value)} />
            <button className="os-btn-primary">Apply</button>
            <button type="button" className="os-btn" onClick={() => { setUrl(""); os.setWallpaper(""); }}>Reset</button>
          </form>
        </div>
      </main>
    </div>
  );
}
