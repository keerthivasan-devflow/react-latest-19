import { useState } from "react";
import json from "../../utils/data.json";

const FileExplorer = () => {
  const [nodes, setNodes] = useState(json);
  const [isExpanded, setIsExpanded] = useState({});

  const addNode = (nodeId) => {
    const val = prompt("Enter filename:");

    // If the user clicks Cancel, prompt() returns null and calling .trim() on null throws an error. so use the following:
    if (val === null) return;

    const trimmedVal = val.trim();
    if (!trimmedVal) return;

    const updateNode = (nodes) => {
      return nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            children: [
              ...(node.children || []),
              {
                id: crypto.randomUUID(),
                name: trimmedVal,
                isFolder: !trimmedVal.includes("."),
                children: [],
              },
            ],
          };
        }

        if (node.isFolder) {
          return {
            ...node,
            children: updateNode(node.children || []),
          };
        }
        return node;
      });
    };

    setNodes((prev) => updateNode(prev));

    setIsExpanded((prev) => ({
      ...prev,
      [nodeId]: true,
    }));
  };

  const FileNode = ({ node, addNode }) => {
    return (
      <li>
        <span
          onClick={() =>
            setIsExpanded((prev) => ({
              ...prev,
              [node.id]: !prev[node.id],
            }))
          }
        >
          {node.isFolder ? "📂" : "📄"}
          {node.name}
        </span>
        {node.isFolder && (
          <button
            className="btn-folder"
            type="button"
            onClick={() => addNode(node.id)}
          >
            +
          </button>
        )}
        <ul>
          {node.isFolder &&
            node.children?.map(
              (child) =>
                isExpanded?.[node.id] && (
                  <FileNode key={child.id} node={child} addNode={addNode} />
                ),
            )}
        </ul>
      </li>
    );
  };

  return (
    <ul className="folders-container">
      {nodes.map((node) => (
        <FileNode key={node.id} node={node} addNode={addNode} />
      ))}
    </ul>
  );
};

export default FileExplorer;
