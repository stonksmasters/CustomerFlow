import { Handle, Position } from "reactflow";
import useFlowStore from "../store/useFlowStore";

export default function EndNode({ data, id }) {
  const selectNode = useFlowStore((s) => s.selectNode);
  return (
    <div className="node node-end" onClick={() => selectNode(id)}>
      <Handle type="target" position={Position.Top} />
      <span className="node-icon">🏁</span>
      <span className="node-label">{data.label}</span>
    </div>
  );
}
