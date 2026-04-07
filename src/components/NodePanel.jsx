import { useState, useEffect } from "react";
import useFlowStore from "../store/useFlowStore";
import { STEP_META } from "../nodes/StepNode";

const SOURCE_OPTIONS = [
  { value: "facebook",  label: "Facebook Ad" },
  { value: "google",    label: "Google Ad" },
  { value: "website",   label: "Website Form" },
  { value: "phone",     label: "Phone Call" },
  { value: "referral",  label: "Referral" },
  { value: "instagram", label: "Instagram" },
  { value: "walkin",    label: "Walk-in" },
];

const ROLE_OPTIONS = ["Sales Consultant", "Installer", "Admin"];

const STEP_TYPE_OPTIONS = Object.entries(STEP_META).map(([value, meta]) => ({
  value,
  label: `${meta.icon}  ${meta.label}`,
}));

function Toggle({ label, checked, onChange }) {
  return (
    <label className="toggle-row">
      <span>{label}</span>
      <button
        type="button"
        className={`toggle-btn ${checked ? "on" : ""}`}
        onClick={() => onChange(!checked)}
        aria-pressed={checked}
      >
        <span className="toggle-thumb" />
      </button>
    </label>
  );
}

export default function NodePanel() {
  const selectedNode = useFlowStore((s) => s.selectedNode);
  const updateNodeData = useFlowStore((s) => s.updateNodeData);
  const deleteNode = useFlowStore((s) => s.deleteNode);
  const selectNode = useFlowStore((s) => s.selectNode);

  const [form, setForm] = useState({});

  useEffect(() => {
    if (selectedNode) setForm(selectedNode.data);
  }, [selectedNode]);

  if (!selectedNode) return null;

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    updateNodeData(selectedNode.id, { [field]: value });
  };

  const isNonDeletable = selectedNode.type === "start";

  return (
    <div className="node-panel">
      <div className="node-panel-header">
        <h3>Edit Step</h3>
        <button className="close-btn" onClick={() => selectNode(null)}>✕</button>
      </div>

      <label>
        Label
        <input
          value={form.label || ""}
          onChange={(e) => handleChange("label", e.target.value)}
        />
      </label>

      {/* ── Lead Source fields ── */}
      {selectedNode.type === "leadSource" && (
        <>
          <label>
            Source Channel
            <select
              value={form.source || "website"}
              onChange={(e) => handleChange("source", e.target.value)}
            >
              {SOURCE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>
          <label>
            Detail (optional)
            <input
              value={form.detail || ""}
              onChange={(e) => handleChange("detail", e.target.value)}
              placeholder="e.g. Campaign name, URL..."
            />
          </label>
        </>
      )}

      {/* ── Business Step fields ── */}
      {selectedNode.type === "step" && (
        <>
          <label>
            Step Type
            <select
              value={form.stepType || "consultation"}
              onChange={(e) => handleChange("stepType", e.target.value)}
            >
              {STEP_TYPE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>

          <label>
            Assigned To
            <select
              value={form.assignee || "Sales Consultant"}
              onChange={(e) => handleChange("assignee", e.target.value)}
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </label>

          <label>
            Notes
            <textarea
              rows={2}
              value={form.notes || ""}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Internal notes for this step..."
            />
          </label>

          <div className="panel-section-label">Notifications</div>
          <div className="toggle-group">
            <Toggle
              label="Customer SMS"
              checked={!!form.notifyCustomerSMS}
              onChange={(v) => handleChange("notifyCustomerSMS", v)}
            />
            <Toggle
              label="Customer Email"
              checked={!!form.notifyCustomerEmail}
              onChange={(v) => handleChange("notifyCustomerEmail", v)}
            />
            <Toggle
              label="Team Alert"
              checked={!!form.notifyTeam}
              onChange={(v) => handleChange("notifyTeam", v)}
            />
          </div>
        </>
      )}

      {/* ── Automation fields ── */}
      {(selectedNode.type === "action" || selectedNode.type === "email") && (
        <label>
          Message
          <textarea
            rows={3}
            value={form.message || ""}
            onChange={(e) => handleChange("message", e.target.value)}
            placeholder="Enter message content..."
          />
        </label>
      )}

      {selectedNode.type === "delay" && (
        <label>
          Delay (minutes)
          <input
            type="number"
            min={1}
            value={form.delay || 60}
            onChange={(e) => handleChange("delay", Number(e.target.value))}
          />
        </label>
      )}

      {selectedNode.type === "condition" && (
        <label>
          Condition
          <input
            value={form.condition || ""}
            onChange={(e) => handleChange("condition", e.target.value)}
            placeholder="e.g. No reply in 1 hour"
          />
        </label>
      )}

      {!isNonDeletable && (
        <button
          className="delete-btn"
          onClick={() => deleteNode(selectedNode.id)}
        >
          Delete Step
        </button>
      )}
    </div>
  );
}
