import { create } from "zustand";
import { persist } from "zustand/middleware";
import { addEdge, applyNodeChanges, applyEdgeChanges } from "reactflow";

let nodeIdCounter = 46;

const DEFAULT_NODES = [{"id":"1","type":"start","position":{"x":259.4641971178024,"y":-1237.8278820657183},"data":{"label":"Lead Created","type":"start"},"width":140,"height":63,"selected":false,"dragging":false,"positionAbsolute":{"x":259.4641971178024,"y":-1237.8278820657183}},{"id":"3","type":"leadSource","position":{"x":265.077395407165,"y":-1031.0511320888013},"data":{"label":"Google Ad","message":"","delay":0,"condition":null,"source":"google","detail":"","type":"leadSource"},"width":140,"height":63,"selected":false,"positionAbsolute":{"x":265.077395407165,"y":-1031.0511320888013},"dragging":false},{"id":"4","type":"leadSource","position":{"x":117.92372027922465,"y":-389.284461531058},"data":{"label":"Website Form","message":"","delay":0,"condition":null,"source":"website","detail":"Self Booking","type":"leadSource"},"width":140,"height":82,"selected":false,"positionAbsolute":{"x":117.92372027922465,"y":-389.284461531058},"dragging":false},{"id":"5","type":"leadSource","position":{"x":-177.03747795473805,"y":-789.0948328522873},"data":{"label":"Phone Call","message":"","delay":0,"condition":null,"source":"phone","detail":"","type":"leadSource"},"width":140,"height":63,"selected":false,"positionAbsolute":{"x":-177.03747795473805,"y":-789.0948328522873},"dragging":false},{"id":"7","type":"email","position":{"x":283.7537571417765,"y":-167.99584087928278},"data":{"label":"Send Email","message":"Thank you for booking, here are details\n","delay":0,"condition":null,"source":null,"type":"email"},"width":154,"height":82,"selected":false,"positionAbsolute":{"x":283.7537571417765,"y":-167.99584087928278},"dragging":false},{"id":"8","type":"step","position":{"x":266.20393353998105,"y":-36.063298081973606},"data":{"label":"OTW \u2013 Consultation","stepType":"otw_consult","assignee":"Sales Consultant","notes":"","notifyCustomerSMS":true,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":190,"height":77,"selected":false,"positionAbsolute":{"x":266.20393353998105,"y":-36.063298081973606},"dragging":false},{"id":"9","type":"step","position":{"x":269.0180836187709,"y":76.7308370402261},"data":{"label":"Consultation","stepType":"consultation","assignee":"Sales Consultant","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":269.0180836187709,"y":76.7308370402261},"dragging":false},{"id":"10","type":"step","position":{"x":269.9751651615506,"y":185.37949455863742},"data":{"label":"Quote Sent","stepType":"quote","assignee":"Sales Consultant","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":269.9751651615506,"y":185.37949455863742},"dragging":false},{"id":"12","type":"step","position":{"x":270.8949966099723,"y":296.2218989619706},"data":{"label":"Contract Signed","stepType":"contract","assignee":"Sales Consultant","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":270.8949966099723,"y":296.2218989619706},"dragging":false},{"id":"13","type":"step","position":{"x":272.67785601212597,"y":405.4631475474327},"data":{"label":"Install Scheduled","stepType":"install_scheduled","assignee":"Admin","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":272.67785601212597,"y":405.4631475474327},"dragging":false},{"id":"14","type":"step","position":{"x":271.26146803945187,"y":505.31759173327333},"data":{"label":"OTW \u2013 Install","stepType":"otw_install","assignee":"Installer","notes":"","notifyCustomerSMS":true,"notifyCustomerEmail":true,"notifyTeam":false,"type":"step"},"width":180,"height":77,"selected":false,"positionAbsolute":{"x":271.26146803945187,"y":505.31759173327333},"dragging":false},{"id":"15","type":"step","position":{"x":272.8303530703903,"y":634.3046248552365},"data":{"label":"Install Complete","stepType":"install_complete","assignee":"Installer","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":272.8303530703903,"y":634.3046248552365},"dragging":false},{"id":"16","type":"step","position":{"x":165.82080650913053,"y":755.4346750853031},"data":{"label":"Review Request","stepType":"review","assignee":"Admin","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":165.82080650913053,"y":755.4346750853031},"dragging":false},{"id":"17","type":"step","position":{"x":367.4136755722644,"y":760.3691743358812},"data":{"label":"Follow-up Call","stepType":"follow_up","assignee":"Sales Consultant","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":367.4136755722644,"y":760.3691743358812},"dragging":false},{"id":"18","type":"step","position":{"x":370.27319421456355,"y":973.8287348560689},"data":{"label":"Review Request","stepType":"review","assignee":"Sales Consultant","notes":"","notifyCustomerSMS":true,"notifyCustomerEmail":true,"notifyTeam":false,"type":"step"},"width":180,"height":77,"selected":false,"positionAbsolute":{"x":370.27319421456355,"y":973.8287348560689},"dragging":false},{"id":"19","type":"step","position":{"x":369.8060811323089,"y":867.8351945330171},"data":{"label":"Referral Ask","stepType":"referral","assignee":"Sales Consultant","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":369.8060811323089,"y":867.8351945330171},"dragging":false},{"id":"20","type":"email","position":{"x":382.9683438793081,"y":1100.6559993419653},"data":{"label":"Send Email","message":"Thank you for your business. At Shades of Texas our goal is to serve you!","delay":0,"condition":null,"source":null,"type":"email"},"width":154,"height":82,"selected":false,"positionAbsolute":{"x":382.9683438793081,"y":1100.6559993419653},"dragging":false},{"id":"25","type":"step","position":{"x":105.72365062231995,"y":-861.7589629174623},"data":{"label":"Phone Call Lead","stepType":"follow_up","assignee":"Admin","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":105.72365062231995,"y":-861.7589629174623},"dragging":false},{"id":"27","type":"step","position":{"x":257.03530351719724,"y":-629.3663955929459},"data":{"label":"Booking Form","stepType":"consultation","assignee":"Admin","notes":"Booking Form","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":257.03530351719724,"y":-629.3663955929459},"dragging":false},{"id":"28","type":"step","position":{"x":405.012162257873,"y":-911.084169934027},"data":{"label":"Contact Form","stepType":"consultation","assignee":"Admin","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":405.012162257873,"y":-911.084169934027},"dragging":false},{"id":"32","type":"step","position":{"x":406.2099206848435,"y":-767.5162989071919},"data":{"label":"Follow-up Call","stepType":"follow_up","assignee":"Admin","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":406.2099206848435,"y":-767.5162989071919},"dragging":false},{"id":"44","type":"step","position":{"x":715.9427775395479,"y":-719.6516702624208},"data":{"label":"Contact Form","stepType":"consultation","assignee":"Admin","notes":"","notifyCustomerSMS":false,"notifyCustomerEmail":false,"notifyTeam":false,"type":"step"},"width":180,"height":52,"selected":false,"positionAbsolute":{"x":715.9427775395479,"y":-719.6516702624208},"dragging":false},{"id":"45","type":"step","position":{"x":544.8013712603655,"y":-87.27725338527563},"data":{"label":"Date Change","stepType":"quote","assignee":"Sales Consultant","notes":"Customer Changes consultation","notifyCustomerSMS":false,"notifyCustomerEmail":true,"notifyTeam":false,"type":"step"},"width":180,"height":77,"selected":false,"positionAbsolute":{"x":544.8013712603655,"y":-87.27725338527563},"dragging":false},{"id":"46","type":"step","position":{"x":557.0525682765364,"y":459.3339565254458},"data":{"label":"Installation Date Change","stepType":"quote","assignee":"Sales Consultant","notes":"Customer Changes Installation Date","notifyCustomerSMS":false,"notifyCustomerEmail":true,"notifyTeam":false,"type":"step"},"width":219,"height":77,"selected":false,"positionAbsolute":{"x":557.0525682765364,"y":459.3339565254458},"dragging":false}];

const DEFAULT_EDGES = [{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"4","sourceHandle":null,"target":"7","targetHandle":null,"id":"reactflow__edge-4-7"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"7","sourceHandle":null,"target":"8","targetHandle":null,"id":"reactflow__edge-7-8"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"8","sourceHandle":null,"target":"9","targetHandle":null,"id":"reactflow__edge-8-9"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"9","sourceHandle":null,"target":"10","targetHandle":null,"id":"reactflow__edge-9-10"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"10","sourceHandle":null,"target":"12","targetHandle":null,"id":"reactflow__edge-10-12"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"12","sourceHandle":null,"target":"13","targetHandle":null,"id":"reactflow__edge-12-13"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"13","sourceHandle":null,"target":"14","targetHandle":null,"id":"reactflow__edge-13-14"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"14","sourceHandle":null,"target":"15","targetHandle":null,"id":"reactflow__edge-14-15"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"15","sourceHandle":null,"target":"17","targetHandle":null,"id":"reactflow__edge-15-17"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"17","sourceHandle":null,"target":"19","targetHandle":null,"id":"reactflow__edge-17-19"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"19","sourceHandle":null,"target":"18","targetHandle":null,"id":"reactflow__edge-19-18"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"18","sourceHandle":null,"target":"20","targetHandle":null,"id":"reactflow__edge-18-20"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"15","sourceHandle":null,"target":"16","targetHandle":null,"id":"reactflow__edge-15-16"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"3","sourceHandle":null,"target":"27","targetHandle":null,"id":"reactflow__edge-3-27","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"3","sourceHandle":null,"target":"25","targetHandle":null,"id":"reactflow__edge-3-25","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"3","sourceHandle":null,"target":"28","targetHandle":null,"id":"reactflow__edge-3-28","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"28","sourceHandle":null,"target":"32","targetHandle":null,"id":"reactflow__edge-28-32","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"32","sourceHandle":null,"target":"27","targetHandle":null,"id":"reactflow__edge-32-27","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"25","sourceHandle":null,"target":"27","targetHandle":null,"id":"reactflow__edge-25-27","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"27","sourceHandle":null,"target":"7","targetHandle":null,"id":"reactflow__edge-27-7","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"5","sourceHandle":null,"target":"27","targetHandle":null,"id":"reactflow__edge-5-27","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"44","sourceHandle":null,"target":"27","targetHandle":null,"id":"reactflow__edge-44-27","selected":false},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"7","sourceHandle":null,"target":"45","targetHandle":null,"id":"reactflow__edge-7-45"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"45","sourceHandle":null,"target":"8","targetHandle":null,"id":"reactflow__edge-45-8"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"13","sourceHandle":null,"target":"46","targetHandle":null,"id":"reactflow__edge-13-46"},{"animated":true,"style":{"stroke":"#7c3aed","strokeWidth":2},"source":"46","sourceHandle":null,"target":"14","targetHandle":null,"id":"reactflow__edge-46-14"}];

const useFlowStore = create(
  persist(
    (set, get) => ({
      nodes: DEFAULT_NODES,
      edges: DEFAULT_EDGES,
      selectedNode: null,

      onNodesChange: (changes) =>
        set((state) => ({ nodes: applyNodeChanges(changes, state.nodes) })),

      onEdgesChange: (changes) =>
        set((state) => ({ edges: applyEdgeChanges(changes, state.edges) })),

      onConnect: (connection) =>
        set((state) => ({ edges: addEdge(connection, state.edges) })),

      addNode: (type, extra = {}) => {
        const defaults = {
          action:     { label: "Send SMS",      message: "", delay: 0, condition: null, source: null },
          email:      { label: "Send Email",    message: "", delay: 0, condition: null, source: null },
          delay:      { label: "Wait 1 Hour",   delay: 60, message: "", condition: null, source: null },
          condition:  { label: "If / Else",     message: "", delay: 0, condition: "Did they respond?", source: null },
          end:        { label: "End Journey",   message: "", delay: 0, condition: null, source: null },
          leadSource: { label: extra.label || "New Lead Source", message: "", delay: 0, condition: null, source: extra.source || "website", detail: "" },
          step: {
            label: extra.label || "New Step",
            stepType: extra.stepType || "consultation",
            assignee: extra.assignee || "",
            notes: "",
            notifyCustomerSMS: false,
            notifyCustomerEmail: false,
            notifyTeam: false,
          },
        };
        const id = `${++nodeIdCounter}`;
        const newNode = {
          id,
          type,
          position: { x: 200 + Math.random() * 300, y: 150 + Math.random() * 200 },
          data: { ...defaults[type], type, ...extra },
        };
        set((state) => ({ nodes: [...state.nodes, newNode] }));
      },

      selectNode: (nodeId) => {
        const node = get().nodes.find((n) => n.id === nodeId) || null;
        set({ selectedNode: node });
      },

      updateNodeData: (nodeId, data) => {
        set((state) => ({
          nodes: state.nodes.map((n) =>
            n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n
          ),
          selectedNode:
            state.selectedNode?.id === nodeId
              ? { ...state.selectedNode, data: { ...state.selectedNode.data, ...data } }
              : state.selectedNode,
        }));
      },

      deleteNode: (nodeId) => {
        set((state) => ({
          nodes: state.nodes.filter((n) => n.id !== nodeId),
          edges: state.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
          selectedNode: state.selectedNode?.id === nodeId ? null : state.selectedNode,
        }));
      },

      importFlow: (json) => {
        try {
          const { nodes, edges } = JSON.parse(json);
          const maxId = nodes.reduce((max, n) => Math.max(max, parseInt(n.id, 10) || 0), 0);
          nodeIdCounter = maxId;
          set({ nodes, edges, selectedNode: null });
        } catch {
          alert("Invalid JSON file.");
        }
      },

      exportFlow: () => {
        const { nodes, edges } = get();
        return JSON.stringify({ nodes, edges }, null, 2);
      },
    }),
    {
      name: "shades-of-texas-journey-v3",
      partialize: (state) => ({ nodes: state.nodes, edges: state.edges }),
    }
  )
);

export default useFlowStore;
