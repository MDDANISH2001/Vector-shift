// CustomInput.jsx
// Dynamic text input that extracts variables and supports auto-resize

import { useEffect, useRef } from "react";
import { useStore } from "../store";

export const CustomInput = ({
  nodeId,
  field,
  value,
  onChange,
  enableVariables = false,
}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const textareaRef = useRef(null);

  // Extract variables from text like {{ variableName }}
  const extractVariables = (text) => {
    if (!enableVariables || !text) return [];

    // Regex to match {{ validJsIdentifier }}
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...text.matchAll(regex)];

    // Extract unique variable names
    const variables = [...new Set(matches.map((match) => match[1]))];
    return variables;
  };

  // Handle text change
  const handleChange = (e) => {
    const newValue = e.target.value;
    onChange(field.name, newValue);

    // Extract and update variables if enabled
    if (enableVariables) {
      const variables = extractVariables(newValue);

      // Update the node data with the text value
      updateNodeField(nodeId, field.name, newValue);

      // Update the variables array in node data
      updateNodeField(nodeId, "variables", variables);
    }
  };

  // Auto-resize textarea based on content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Reset height to calculate new height
      textarea.style.height = "auto";
      // Set new height based on scroll height
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [value]);

  // Render preview with badge-styled variables
  const renderPreview = () => {
    if (!enableVariables || !value) return null;
    
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const parts = [];
    let lastIndex = 0;
    let match;
    
    while ((match = regex.exec(value)) !== null) {
      // Add text before the variable
      if (match.index > lastIndex) {
        parts.push(
          <span key={`text-${lastIndex}`}>
            {value.substring(lastIndex, match.index)}
          </span>
        );
      }
      
      // Add variable as badge
      parts.push(
        <span
          key={`var-${match.index}`}
          className="inline-flex items-center px-2 py-0.5 rounded bg-blue-600 text-white text-xs font-medium mx-0.5"
        >
          {match[1]}
        </span>
      );
      
      lastIndex = match.index + match[0].length;
    }
    
    // Add remaining text
    if (lastIndex < value.length) {
      parts.push(
        <span key={`text-${lastIndex}`}>
          {value.substring(lastIndex)}
        </span>
      );
    }
    
    return (
      <div className="mt-2 p-2 bg-neutral-900 rounded border border-neutral-700 text-sm text-white min-h-[36px]">
        {parts}
      </div>
    );
  };

  return (
    <div>
      <textarea
        ref={textareaRef}
        value={value || ""}
        onChange={handleChange}
        className="nodrag w-full px-2 py-1.5 text-sm bg-neutral-800 border border-neutral-700 rounded text-white placeholder-neutral-500 focus:outline-none focus:border-blue-600 resize-none overflow-hidden transition-all"
        style={{
          minHeight: "36px",
          maxHeight: "200px",
          minWidth: "100%",
        }}
        placeholder={field.placeholder}
        rows={1}
      />
      {renderPreview()}
    </div>
  );
};
