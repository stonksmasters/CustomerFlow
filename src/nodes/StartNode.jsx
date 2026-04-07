import { Handle, Position } from "reactflow";
import useFlowStore from "../store/useFlowStore";

export default function StartNode({ data, id }) {
  const selectNode = useFlowStore((s) => s.selectNode);
  return (
    <div className="node node-start" onClick={() => selectNode(id)}>
      <span className="node-icon">🚀</span>
      <span className="node-label">{data.label}</span>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
