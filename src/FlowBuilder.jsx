import { useCallback, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Panel,
} from "reactflow";
import "reactflow/dist/style.css";

import useFlowStore from "./store/useFlowStore";
import StartNode from "./nodes/StartNode";
import ActionNode from "./nodes/ActionNode";
import EmailNode from "./nodes/EmailNode";
import DelayNode from "./nodes/DelayNode";
import ConditionNode from "./nodes/ConditionNode";
import LeadSourceNode from "./nodes/LeadSourceNode";
import EndNode from "./nodes/EndNode";
import StepNode from "./nodes/StepNode";
import LabeledEdge from "./edges/LabeledEdge";
import Sidebar from "./components/Sidebar";
import NodePanel from "./components/NodePanel";

const nodeTypes = {
  start: StartNode,
  action: ActionNode,
  email: EmailNode,
  delay: DelayNode,
  condition: ConditionNode,
  leadSource: LeadSourceNode,
  end: EndNode,
  step: StepNode,
};

const edgeTypes = {
  labeled: LabeledEdge,
};

const minimapNodeColor = (node) => {
  const colors = {
    start: "#7c3aed",
    action: "#a855f7",
    email: "#0ea5e9",
    delay: "#f59e0b",
    condition: "#10b981",
    leadSource: "#06b6d4",
    end: "#ef4444",
    step: "#6366f1",
  };
  return colors[node.type] || "#94a3b8";
};

export default function FlowBuilder() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, exportFlow } =
    useFlowStore();
  const [exported, setExported] = useState(false);

  // Auto-label edges from condition nodes based on which handle was used
  const handleConnect = useCallback(
    (params) => {
      const sourceNode = nodes.find((n) => n.id === params.source);
      let extra = {
        type: "labeled",
        animated: true,
        style: { stroke: "#7c3aed", strokeWidth: 2 },
      };

      if (sourceNode?.type === "condition") {
        if (params.sourceHandle === "yes") {
          extra = { ...extra, label: "Yes", style: { stroke: "#10b981", strokeWidth: 2 } };
        } else if (params.sourceHandle === "no") {
          extra = { ...extra, label: "No", style: { stroke: "#ef4444", strokeWidth: 2 } };
        }
      }

      onConnect({ ...params, ...extra });
    },
    [nodes, onConnect]
  );

  const handleExport = useCallback(() => {
    const json = exportFlow();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "customer-journey.json";
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  }, [exportFlow]);

  return (
    <div className="app-layout">
      <Sidebar onExport={handleExport} />
      <div className="canvas-wrapper">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={handleConnect}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.25 }}
          defaultEdgeOptions={{ type: "labeled", animated: true, style: { stroke: "#7c3aed", strokeWidth: 2 } }}
        >
          <Background color="#334155" gap={24} size={1.5} />
          <Controls />
          <MiniMap
            nodeColor={minimapNodeColor}
            maskColor="rgba(15,23,42,0.6)"
            style={{ background: "#1e293b" }}
          />
          <Panel position="top-right">
            {exported && (
              <div className="toast">✅ Exported!</div>
            )}
          </Panel>
        </ReactFlow>
        <NodePanel />
      </div>
    </div>
  );
}
