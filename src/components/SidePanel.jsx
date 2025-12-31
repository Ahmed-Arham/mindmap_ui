export default function SidePanel({ node }) {
  if (!node) {
    return (
      <div style={{ padding: "20px", color: "#555" }}>
        <h3>Node Details</h3>
        <p>Select a node to see details</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{node.title}</h2>

      <p>
        <strong>Summary:</strong>
        <br />
        {node.summary}
      </p>

      <p>
        <strong>Description:</strong>
        <br />
        {node.description}
      </p>

      {node.children && (
        <p>
          <strong>Children:</strong> {node.children.length}
        </p>
      )}
    </div>
  );
}
