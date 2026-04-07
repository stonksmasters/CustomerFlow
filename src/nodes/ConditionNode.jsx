import { Handle, Position } from "reactflow";
import useFlowStore from "../store/useFlowStore";

export default function ConditionNode({ data, id }) {
  const selectNode = useFlowStore((s) => s.selectNode);
  return (
    <div className="node node-condition" onClick={() => selectNode(id)}>
      <Handle type="target" position={Position.Top} />
      <span className="node-icon">🔀</span>
      <span className="node-label">{data.label}</span>
      {data.condition && <p className="node-sub">{data.condition}</p>}
      <div className="condition-handles">
        <span className="condition-handle-label yes">Yes</span>
        <span className="condition-handle-label no">No</span>
      </div>
      <Handle type="source" position={Position.Bottom} id="yes" style={{ left: "27%" }} />
      <Handle type="source" position={Position.Bottom} id="no" style={{ left: "73%" }} />
    </div>
  );
}
