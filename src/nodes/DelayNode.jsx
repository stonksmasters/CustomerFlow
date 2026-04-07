import { Handle, Position } from "reactflow";
import useFlowStore from "../store/useFlowStore";

export default function DelayNode({ data, id }) {
  const selectNode = useFlowStore((s) => s.selectNode);
  return (
    <div className="node node-delay" onClick={() => selectNode(id)}>
      <Handle type="target" position={Position.Top} />
      <span className="node-icon">⏳</span>
      <span className="node-label">{data.label}</span>
      {data.delay > 0 && (
        <p className="node-sub">
          {data.delay >= 1440
            ? `${data.delay / 1440}d`
            : data.delay >= 60
            ? `${data.delay / 60}h`
            : `${data.delay}m`}
        </p>
      )}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
