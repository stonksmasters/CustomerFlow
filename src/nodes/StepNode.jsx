import { Handle, Position } from "reactflow";
import useFlowStore from "../store/useFlowStore";

export const STEP_META = {
  consultation:      { icon: "🗓️",  label: "Consultation",       color: "#6366f1", role: "Sales Consultant" },
  otw_consult:       { icon: "🚗",  label: "OTW – Consultation", color: "#8b5cf6", role: "Sales Consultant" },
  quote:             { icon: "📋",  label: "Quote Sent",         color: "#0ea5e9", role: "Sales Consultant" },
  contract:          { icon: "✍️",  label: "Contract Signed",    color: "#10b981", role: "Sales Consultant" },
  payment:           { icon: "💳",  label: "Payment Collected",  color: "#22c55e", role: "Admin" },
  install_scheduled: { icon: "📅",  label: "Install Scheduled",  color: "#f59e0b", role: "Admin" },
  otw_install:       { icon: "🚐",  label: "OTW – Install",      color: "#f97316", role: "Installer" },
  install_complete:  { icon: "✅",  label: "Install Complete",   color: "#84cc16", role: "Installer" },
  review:            { icon: "⭐",  label: "Review Request",     color: "#eab308", role: "Admin" },
  referral:          { icon: "👥",  label: "Referral Ask",       color: "#a855f7", role: "Admin" },
  follow_up:         { icon: "📱",  label: "Follow-up Call",     color: "#94a3b8", role: "Sales Consultant" },
};

const ROLE_COLORS = {
  "Sales Consultant": "#6366f1",
  "Installer":        "#f97316",
  "Admin":            "#22c55e",
};

export default function StepNode({ data, id }) {
  const selectNode = useFlowStore((s) => s.selectNode);
  const meta = STEP_META[data.stepType] || STEP_META.consultation;
  const assignee = data.assignee || meta.role;
  const roleColor = ROLE_COLORS[assignee] || "#94a3b8";

  return (
    <div
      className="node node-step"
      style={{ "--step-color": meta.color }}
      onClick={() => selectNode(id)}
    >
      <Handle type="target" position={Position.Top} />

      <div className="step-node-inner">
        <span className="node-icon">{meta.icon}</span>
        <div className="step-node-text">
          <span className="node-label">{data.label || meta.label}</span>
          <span className="step-assignee" style={{ color: roleColor }}>
            {assignee}
          </span>
        </div>
      </div>

      {(data.notifyCustomerSMS || data.notifyCustomerEmail || data.notifyTeam) && (
        <div className="step-notify-badges">
          {data.notifyCustomerSMS   && <span className="badge badge-sms"  title="Customer SMS">SMS</span>}
          {data.notifyCustomerEmail && <span className="badge badge-email" title="Customer Email">Email</span>}
          {data.notifyTeam          && <span className="badge badge-team"  title="Team Alert">Team</span>}
        </div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
