import { Handle, Position } from "reactflow";
import useFlowStore from "../store/useFlowStore";

const SOURCE_META = {
  facebook:  { icon: "📘", color: "#1877f2", label: "Facebook Ad" },
  google:    { icon: "🔍", color: "#fbbc05", label: "Google Ad" },
  website:   { icon: "🌐", color: "#06b6d4", label: "Website Form" },
  phone:     { icon: "📞", color: "#22c55e", label: "Phone Call" },
  referral:  { icon: "👥", color: "#a855f7", label: "Referral" },
  instagram: { icon: "📸", color: "#e1306c", label: "Instagram" },
  walkin:    { icon: "🚶", color: "#94a3b8", label: "Walk-in" },
};

export default function LeadSourceNode({ data, id }) {
  const selectNode = useFlowStore((s) => s.selectNode);
  const meta = SOURCE_META[data.source] || SOURCE_META.website;

  return (
    <div
      className="node node-lead-source"
      style={{ "--source-color": meta.color }}
      onClick={() => selectNode(id)}
    >
      <span className="node-icon">{meta.icon}</span>
      <span className="node-label">{data.label || meta.label}</span>
      {data.detail && <p className="node-sub">{data.detail}</p>}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
