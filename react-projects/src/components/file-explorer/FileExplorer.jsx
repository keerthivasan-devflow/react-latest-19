import { useState } from "react";
import json from "../../data.json";
import createFolder from "../../assets/create-folder.jpg";

const FileStructure = () => {
  const [data, setData] = useState(json);
  const [isExpanded, setIsExpanded] = useState({});

  const FileNode = ({ node }) => {
    return (
      <li>
        <span className="folder-level">
          <span
            onClick={() =>
              setIsExpanded((prev) => {
                return { ...prev, [node.name]: !prev[node.name] };
              })
            }
          >
            {node.isFolder ? "📂" : "📄"}
          </span>
          <span>{node.name}</span>
          {/* {node.isFolder && (
            <span onClick={() => addNodeList(node.id)}>
              <img
                src={createFolder}
                title="create-folder"
                height={35}
                width={35}
              />
            </span>
          )} */}
        </span>

        <ul>
          {node.isFolder &&
            node.children?.map(
              (child) =>
                isExpanded?.[node.name] && (
                  <FileNode key={child.id} node={child} />
                ),
            )}
        </ul>
      </li>
    );
  };

  return (
    <ul className="folders-container">
      {data.map((node) => (
        <FileNode key={node.id} node={node} />
      ))}
    </ul>
  );
};

export default FileStructure;
