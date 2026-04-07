import { Handle, Position } from "reactflow";
import useFlowStore from "../store/useFlowStore";

export default function ActionNode({ data, id }) {
  const selectNode = useFlowStore((s) => s.selectNode);
  return (
    <div className="node node-action" onClick={() => selectNode(id)}>
      <Handle type="target" position={Position.Top} />
      <span className="node-icon">📩</span>
      <span className="node-label">{data.label}</span>
      {data.message && <p className="node-sub">{data.message}</p>}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
