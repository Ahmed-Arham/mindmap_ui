import { useState } from "react";
import MindMap from "./components/MindMap";
import SidePanel from "./components/SidePanel";

function App() {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ flex: 3 }}>
        <MindMap onSelect={setSelectedNode} />
      </div>

      <div
        style={{
          flex: 1,
          borderLeft: "1px solid #ddd",
          background: "#f9f9f9",
        }}
      >
        <SidePanel node={selectedNode} />
      </div>
    </div>
  );
}

export default App;
