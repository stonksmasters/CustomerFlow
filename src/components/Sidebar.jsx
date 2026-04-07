import { useState } from "react";
import useFlowStore from "../store/useFlowStore";
import { STEP_META } from "../nodes/StepNode";

const LEAD_SOURCES = [
  { source: "facebook",  icon: "📘", label: "Facebook Ad",   color: "#1877f2" },
  { source: "google",    icon: "🔍", label: "Google Ad",     color: "#fbbc05" },
  { source: "website",   icon: "🌐", label: "Website Form",  color: "#06b6d4" },
  { source: "phone",     icon: "📞", label: "Phone Call",    color: "#22c55e" },
  { source: "referral",  icon: "👥", label: "Referral",      color: "#a855f7" },
  { source: "instagram", icon: "📸", label: "Instagram",     color: "#e1306c" },
  { source: "walkin",    icon: "🚶", label: "Walk-in",       color: "#94a3b8" },
];

const GROUPS = [
  {
    id: "lead-sources",
    label: "Lead Sources",
    items: LEAD_SOURCES.map((s) => ({
      type: "leadSource",
      icon: s.icon,
      label: s.label,
      color: s.color,
      extra: { source: s.source, label: s.label },
    })),
  },
  {
    id: "business-steps",
    label: "Business Steps",
    items: Object.entries(STEP_META).map(([stepType, meta]) => ({
      type: "step",
      icon: meta.icon,
      label: meta.label,
      color: meta.color,
      extra: { stepType, label: meta.label, assignee: meta.role },
    })),
  },
  {
    id: "automations",
    label: "Automations",
    items: [
      { type: "action", icon: "📩", label: "Send SMS",   color: "#a855f7", extra: {} },
      { type: "email",  icon: "✉️", label: "Send Email", color: "#0ea5e9", extra: {} },
      { type: "delay",  icon: "⏳", label: "Delay",      color: "#f59e0b", extra: {} },
    ],
  },
  {
    id: "logic",
    label: "Logic",
    items: [
      { type: "condition", icon: "🔀", label: "Condition",    color: "#10b981", extra: {} },
      { type: "end",       icon: "🏁", label: "End Journey",  color: "#ef4444", extra: {} },
    ],
  },
];

function SidebarGroup({ group, addNode }) {
  const [open, setOpen] = useState(group.id !== "automations");
  return (
    <div className="sidebar-group">
      <button className="group-toggle" onClick={() => setOpen((o) => !o)}>
        <span>{group.label}</span>
        <span className={`chevron ${open ? "open" : ""}`}>›</span>
      </button>
      {open && (
        <div className="node-palette">
          {group.items.map(({ type, icon, label, color, extra }) => (
            <button
              key={`${type}-${label}`}
              className="palette-btn"
              style={{ "--accent": color }}
              onClick={() => addNode(type, extra)}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ onExport }) {
  const addNode = useFlowStore((s) => s.addNode);
  const importFlow = useFlowStore((s) => s.importFlow);

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => importFlow(ev.target.result);
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Journey Builder</h2>
        <p>Add blocks and connect them to build your customer flow.</p>
      </div>

      <div className="sidebar-sections">
        {GROUPS.map((group) => (
          <SidebarGroup key={group.id} group={group} addNode={addNode} />
        ))}
      </div>

      <div className="sidebar-footer">
        <button className="export-btn" onClick={onExport}>Export JSON</button>
        <button className="import-btn" onClick={handleImport}>Import JSON</button>
      </div>
    </aside>
  );
}
