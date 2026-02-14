import { Handle, Position, useReactFlow } from "reactflow";
import { useState } from "react";
import { CustomInput } from "../components/CustomInput";
import { useStore } from "../store";

export const BaseNode = ({ id, data, config }) => {
  const { deleteElements } = useReactFlow();
  const updateNodeField = useStore((state) => state.updateNodeField);

  // Subscribe to this specific node's data changes
  const nodeData = useStore((state) => {
    const node = state.nodes.find((n) => n.id === id);
    return node?.data || data;
  });

  const [fieldValues, setFieldValues] = useState(() => {
    const initialState = {};
    config.fields?.forEach((field) => {
      initialState[field.name] =
        nodeData?.[field.name] || field.defaultValue || "";
    });
    return initialState;
  });

  // Get dynamic variables from node data (for variable handles)
  const dynamicVariables = nodeData?.variables || [];

  console.log("Dynamic variables for node", id, ":", dynamicVariables);

  const handleFieldChange = (fieldName, value) => {
    // Update local state for immediate UI response
    setFieldValues((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    // Update store so data persists
    updateNodeField(id, fieldName, value);
  };

  const handleDelete = () => {
    deleteElements({ nodes: [{ id }] });
  };

  const fieldComponents = {
    text: (field, value, onChange) => {
      // Use CustomInput if enableVariables is true
      if (field.enableVariables) {
        return (
          <CustomInput
            nodeId={id}
            field={field}
            value={value}
            onChange={onChange}
            enableVariables={true}
          />
        );
      }

      // Regular text input
      return (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(field.name, e.target.value)}
          className="nodrag w-full px-2 py-1.5 text-sm bg-neutral-800 border border-neutral-700 rounded text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
          placeholder={field.placeholder}
        />
      );
    },

    select: (field, value, onChange) => (
      <select
        value={value}
        onChange={(e) => onChange(field.name, e.target.value)}
        className="nodrag w-full px-2 py-1.5 text-sm bg-neutral-800 border border-neutral-700 rounded text-white focus:outline-none focus:border-neutral-500"
      >
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    ),

    textarea: (field, value, onChange) => (
      <textarea
        value={value}
        onChange={(e) => onChange(field.name, e.target.value)}
        className="nodrag w-full px-2 py-1.5 text-sm bg-neutral-800 border border-neutral-700 rounded text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 resize-none"
        placeholder={field.placeholder}
        rows={field.rows || 2}
      />
    ),

    number: (field, value, onChange) => (
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(field.name, e.target.value)}
        className="nodrag w-full px-2 py-1.5 text-sm bg-neutral-800 border border-neutral-700 rounded text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
        placeholder={field.placeholder}
        min={field.min}
        max={field.max}
      />
    ),
  };

  const renderField = (field) => {
    const FieldComponent = fieldComponents[field.type];
    return FieldComponent
      ? FieldComponent(field, fieldValues[field.name], handleFieldChange)
      : null;
  };

  return (
    <div
      className="node-card"
      style={{
        minWidth: config.width || 200,
        maxWidth: config.width === "auto" ? "400px" : config.width,
        minHeight: config.height || 80,
        maxHeight: config.height === "auto" ? "600px" : config.height,
        width: config.width === "auto" ? "fit-content" : config.width,
        height: config.height === "auto" ? "fit-content" : config.height,
        borderColor: config.color || "#525252",
      }}
    >
      {/* Render input handles (static + dynamic) */}
      {config.inputs?.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{
            top:
              config.inputs.length > 1
                ? `${((index + 1) * 100) / (config.inputs.length + 1)}%`
                : "50%",
            background: config.color || "#525252",
          }}
          className="w-2.5 h-2.5 border-2 border-black"
        />
      ))}

      {/* Render dynamic variable handles */}
      {dynamicVariables.map((variable, index) => {
        const topPosition = `${((index + 1) * 100) / (dynamicVariables.length + 1)}%`;
        const handleId = `${id}-${variable}`;

        return (
          <div
            key={`var-wrapper-${variable}`}
            style={{
              position: "absolute",
              left: 0,
              top: topPosition,
              transform: "translateY(-50%)",
            }}
          >
            {/* Variable label - positioned as sibling, not child */}
            <div
              className="absolute left-[-70px] top-1/2 -translate-y-1/2 px-2 py-0.5 bg-blue-600 text-white text-[10px] rounded whitespace-nowrap pointer-events-none z-10"
              style={{
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            >
              {variable}
            </div>

            {/* Handle must be self-closing with NO children */}
            <Handle
              type="target"
              position={Position.Left}
              id={handleId}
              style={{
                position: "relative",
                left: 0,
                top: 0,
                transform: "none",
                background: "#3b82f6",
                border: "2px solid #fff",
              }}
              className="w-3 h-3"
            />
          </div>
        );
      })}

      <div
        className="px-4 py-3 font-medium text-sm text-white flex items-center gap-2 relative"
        style={{ backgroundColor: config.color || "#525252" }}
      >
        {config.icon && (
          <span className="text-base">
            {typeof config.icon === "string" ? config.icon : <config.icon />}
          </span>
        )}
        <span className="flex-1">{config.label}</span>

        <button
          onClick={handleDelete}
          className="nodrag absolute top-1 right-1 w-5 h-5 flex items-center justify-center rounded hover:bg-black/30 transition-colors group"
          aria-label="Delete node"
        >
          <svg
            className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="px-3 py-2.5 space-y-2 bg-neutral-900/80 backdrop-blur-sm">
        {config.description && (
          <p className="text-xs text-neutral-500">{config.description}</p>
        )}

        {config.fields?.map((field) => (
          <div key={field.name} className="space-y-1">
            <label className="block text-xs font-medium text-neutral-400">
              {field.label}
            </label>
            {renderField(field)}
          </div>
        ))}
      </div>

      {config.outputs?.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{
            top:
              config.outputs.length > 1
                ? `${((index + 1) * 100) / (config.outputs.length + 1)}%`
                : "50%",
            background: config.color || "#525252",
          }}
          className="w-2.5 h-2.5 border-2 border-black"
        />
      ))}
    </div>
  );
};
