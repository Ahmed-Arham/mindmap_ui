import { useState, useMemo, useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";
import data from "../data/mindmap.json";

/* ---------------- GRAPH BUILDER ---------------- */

function buildGraph(
  node,
  collapsed,
  nodes = [],
  edges = [],
  x = 0,
  y = 0
) {
  nodes.push({
    id: node.id,
    data: { label: node.title, ...node },
    position: { x, y },
  });

  if (collapsed[node.id]) return { nodes, edges };

  node.children.forEach((child, index) => {
    edges.push({
      id: `${node.id}-${child.id}`,
      source: node.id,
      target: child.id,
    });

    buildGraph(
      child,
      collapsed,
      nodes,
      edges,
      x + 250,
      y + index * 120
    );
  });

  return { nodes, edges };
}

/* ---------------- VIEW CONTROLS ---------------- */

function ViewControls() {
  const { fitView, setViewport } = useReactFlow();

  return (
    <div
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        background: "#fff",
        padding: "8px",
        borderRadius: "6px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        zIndex: 10,
      }}
    >
      <button
        onClick={() => fitView({ padding: 0.2 })}
        style={{ marginRight: 6 }}
      >
        Fit View
      </button>
      <button onClick={() => setViewport({ x: 0, y: 0, zoom: 1 })}>
        Reset
      </button>
    </div>
  );
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function MindMap({ onSelect }) {
  const [collapsed, setCollapsed] = useState({});
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const toggleCollapse = useCallback((nodeId) => {
    setCollapsed((prev) => ({
      ...prev,
      [nodeId]: !prev[nodeId],
    }));
  }, []);

  const { nodes, edges } = useMemo(() => {
    return buildGraph(data, collapsed);
  }, [collapsed]);

  const highlightedNodes = useMemo(() => {
    if (!selectedNodeId) return new Set();

    const related = new Set([selectedNodeId]);

    edges.forEach((edge) => {
      if (edge.source === selectedNodeId) related.add(edge.target);
      if (edge.target === selectedNodeId) related.add(edge.source);
    });

    return related;
  }, [selectedNodeId, edges]);

  const styledNodes = useMemo(() => {
    return nodes.map((node) => ({
      ...node,
      style: selectedNodeId
        ? {
            opacity: highlightedNodes.has(node.id) ? 1 : 0.2,
            border: highlightedNodes.has(node.id)
              ? "2px solid #2563eb"
              : "1px solid #aaa",
            borderRadius: 8,
            padding: 10,
          }
        : {},
    }));
  }, [nodes, highlightedNodes, selectedNodeId]);

  const styledEdges = useMemo(() => {
    return edges.map((edge) => {
      const isActive =
        edge.source === selectedNodeId ||
        edge.target === selectedNodeId;

      return {
        ...edge,
        style: {
          stroke: isActive ? "#2563eb" : "#ccc",
          strokeWidth: isActive ? 2.5 : 1,
          opacity: selectedNodeId ? (isActive ? 1 : 0.2) : 1,
        },
      };
    });
  }, [edges, selectedNodeId]);

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <ReactFlow
        nodes={styledNodes}
        edges={styledEdges}
        onNodeClick={(_, node) => {
          setSelectedNodeId(node.id);
          toggleCollapse(node.id);
          onSelect(node.data);
        }}
        onNodeMouseEnter={(event, node) => {
          setHoveredNode(node.data);
          setMousePos({ x: event.clientX, y: event.clientY });
        }}
        onNodeMouseLeave={() => setHoveredNode(null)}
        fitView
      >
        <Background />
        <Controls />
        <ViewControls />
      </ReactFlow>

      {hoveredNode && (
        <div
          style={{
            position: "fixed",
            top: mousePos.y + 10,
            left: mousePos.x + 10,
            background: "#222",
            color: "#fff",
            padding: "8px 12px",
            borderRadius: "6px",
            fontSize: "14px",
            pointerEvents: "none",
            zIndex: 1000,
          }}
        >
          <strong>{hoveredNode.title}</strong>
          <div>{hoveredNode.summary}</div>
        </div>
      )}
    </div>
  );
}
