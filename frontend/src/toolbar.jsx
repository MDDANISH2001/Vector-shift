// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="h-full flex flex-col p-4 overflow-y-auto shadow-[0px_0px_20px_5px_rgba(0,0,0,0.7)]">
      <div className="mb-4">
        <h3 className="text-xs md:text-sm font-medium text-neutral-400 mb-3">NODES</h3>
        
        <div className="space-y-2 mb-4">
          <DraggableNode type="customInput" label="Input" />
          <DraggableNode type="llm" label="LLM" />
          <DraggableNode type="customOutput" label="Output" />
          <DraggableNode type="text" label="Text" />
        </div>

        <div className="border-t border-blue-900/20 pt-4 space-y-2">
          <DraggableNode type="api" label="API Call" />
          <DraggableNode type="filter" label="Filter" />
          <DraggableNode type="transform" label="Transform" />
          <DraggableNode type="merge" label="Merge" />
          <DraggableNode type="conditional" label="Conditional" />
        </div>
      </div>
    </div>
  );
};
