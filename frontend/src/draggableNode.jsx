// draggableNode.js

import { nodeConfigs } from "./nodes/nodeConfigs";

export const DraggableNode = ({ type, label }) => {
  const config = nodeConfigs[type] || {};

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="cursor-grab px-3 py-2.5 rounded-lg border border-neutral-700/50 bg-gradient-to-br from-neutral-800 to-neutral-900 hover:from-neutral-700 hover:to-neutral-800 hover:border-blue-700/50 transition-all flex items-center gap-2 shadow-md hover:shadow-blue-900/20"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
    >
      {config.icon && (
        <span className="text-base">
          {typeof config.icon === 'string' ? config.icon : <config.icon />}
        </span>
      )}
      <span className="text-xs md:text-sm font-medium">{label}</span>
    </div>
  );
};
