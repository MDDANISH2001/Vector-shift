// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="p-4 bg-gray-50 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Nodes</h3>
            
            {/* Existing Nodes Section */}
            <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2 font-medium">Core Nodes</p>
                <div className="flex flex-wrap gap-2">
                    <DraggableNode type='customInput' label='Input' />
                    <DraggableNode type='llm' label='LLM' />
                    <DraggableNode type='customOutput' label='Output' />
                    <DraggableNode type='text' label='Text' />
                </div>
            </div>

            {/* New Nodes Section */}
            <div>
                <p className="text-xs text-gray-500 mb-2 font-medium">Processing Nodes</p>
                <div className="flex flex-wrap gap-2">
                    <DraggableNode type='api' label='API Call' />
                    <DraggableNode type='filter' label='Filter' />
                    <DraggableNode type='transform' label='Transform' />
                    <DraggableNode type='merge' label='Merge' />
                    <DraggableNode type='conditional' label='Conditional' />
                </div>
            </div>
        </div>
    );
};
