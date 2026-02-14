// nodeConfigs.js
// Configuration objects for all node types

import { FiDownload, FiUpload, FiCpu, FiFileText, FiGlobe, FiSearch, FiZap, FiLink, FiGitBranch } from 'react-icons/fi';

export const nodeConfigs = {
  // ========== EXISTING NODES ========== //

  customInput: {
    label: "Input",
    icon: FiDownload,
    color: "#3b82f6",
    width: 220,
    height: "auto",
    description: "Define pipeline input",
    inputs: [],
    outputs: [{ id: "value", label: "Output" }],
    fields: [
      {
        name: "inputName",
        label: "Name",
        type: "text",
        defaultValue: "input_",
        placeholder: "Enter input name",
      },
      {
        name: "inputType",
        label: "Type",
        type: "select",
        defaultValue: "Text",
        options: [
          { value: "Text", label: "Text" },
          { value: "File", label: "File" },
        ],
      },
    ],
  },

  customOutput: {
    label: "Output",
    icon: FiUpload,
    color: "#10b981",
    width: 220,
    height: "auto",
    description: "Define pipeline output",
    inputs: [{ id: "value", label: "Input" }],
    outputs: [],
    fields: [
      {
        name: "outputName",
        label: "Name",
        type: "text",
        defaultValue: "output_",
        placeholder: "Enter output name",
      },
      {
        name: "outputType",
        label: "Type",
        type: "select",
        defaultValue: "Text",
        options: [
          { value: "Text", label: "Text" },
          { value: "Image", label: "Image" },
        ],
      },
    ],
  },

  llm: {
    label: "LLM",
    icon: FiCpu,
    color: "#8b5cf6",
    width: 200,
    height: "auto",
    description: "Large Language Model",
    inputs: [
      { id: "system", label: "System" },
      { id: "prompt", label: "Prompt" },
    ],
    outputs: [{ id: "response", label: "Response" }],
    fields: [],
  },

  text: {
    label: "Text",
    icon: FiFileText,
    color: "#f59e0b",
    width: 220,
    height: "auto",
    description: "Text content with variable support",
    inputs: [],
    outputs: [{ id: "output", label: "Output" }],
    fields: [
      {
        name: "text",
        label: "Text",
        type: "text",
        enableVariables: true,
        defaultValue: "{{input}}",
        placeholder: "Enter text with {{ variables }}",
      },
    ],
  },

  // ========== NEW NODES ========== //

  api: {
    label: "API Call",
    icon: FiGlobe,
    color: "#ec4899",
    width: 240,
    height: "auto",
    description: "Make HTTP API request",
    inputs: [
      { id: "url", label: "URL" },
      { id: "headers", label: "Headers" },
      { id: "body", label: "Body" },
    ],
    outputs: [
      { id: "response", label: "Response" },
      { id: "error", label: "Error" },
    ],
    fields: [
      {
        name: "method",
        label: "Method",
        type: "select",
        defaultValue: "GET",
        options: [
          { value: "GET", label: "GET" },
          { value: "POST", label: "POST" },
          { value: "PUT", label: "PUT" },
          { value: "DELETE", label: "DELETE" },
        ],
      },
      {
        name: "endpoint",
        label: "Endpoint",
        type: "text",
        defaultValue: "",
        placeholder: "https://api.example.com",
      },
    ],
  },

  filter: {
    label: "Filter",
    icon: FiSearch,
    color: "#06b6d4",
    width: 220,
    height: "auto",
    description: "Filter data by condition",
    inputs: [{ id: "input", label: "Input" }],
    outputs: [
      { id: "true", label: "True" },
      { id: "false", label: "False" },
    ],
    fields: [
      {
        name: "condition",
        label: "Condition",
        type: "select",
        defaultValue: "contains",
        options: [
          { value: "contains", label: "Contains" },
          { value: "equals", label: "Equals" },
          { value: "greater", label: "Greater Than" },
          { value: "less", label: "Less Than" },
        ],
      },
      {
        name: "value",
        label: "Value",
        type: "text",
        defaultValue: "",
        placeholder: "Enter filter value",
      },
    ],
  },

  transform: {
    label: "Transform",
    icon: FiZap,
    color: "#84cc16",
    width: 220,
    height: "auto",
    description: "Transform data format",
    inputs: [{ id: "input", label: "Input" }],
    outputs: [{ id: "output", label: "Output" }],
    fields: [
      {
        name: "operation",
        label: "Operation",
        type: "select",
        defaultValue: "uppercase",
        options: [
          { value: "uppercase", label: "Uppercase" },
          { value: "lowercase", label: "Lowercase" },
          { value: "trim", label: "Trim" },
          { value: "json", label: "Parse JSON" },
          { value: "split", label: "Split" },
        ],
      },
      {
        name: "delimiter",
        label: "Delimiter",
        type: "text",
        defaultValue: ",",
        placeholder: "For split operation",
      },
    ],
  },

  merge: {
    label: "Merge",
    icon: FiLink,
    color: "#f97316",
    width: 200,
    height: "auto",
    description: "Combine multiple inputs",
    inputs: [
      { id: "input1", label: "Input 1" },
      { id: "input2", label: "Input 2" },
      { id: "input3", label: "Input 3" },
    ],
    outputs: [{ id: "output", label: "Merged" }],
    fields: [
      {
        name: "strategy",
        label: "Strategy",
        type: "select",
        defaultValue: "concat",
        options: [
          { value: "concat", label: "Concatenate" },
          { value: "array", label: "Array" },
          { value: "object", label: "Object" },
        ],
      },
    ],
  },

  conditional: {
    label: "Conditional",
    icon: FiGitBranch,
    color: "#6366f1",
    width: 240,
    height: "auto",
    description: "Route based on condition",
    inputs: [
      { id: "input", label: "Input" },
      { id: "condition", label: "Condition" },
    ],
    outputs: [
      { id: "true", label: "If True" },
      { id: "false", label: "If False" },
    ],
    fields: [
      {
        name: "operator",
        label: "Operator",
        type: "select",
        defaultValue: "equals",
        options: [
          { value: "equals", label: "==" },
          { value: "notEquals", label: "!=" },
          { value: "greater", label: ">" },
          { value: "less", label: "<" },
          { value: "includes", label: "Includes" },
        ],
      },
      {
        name: "threshold",
        label: "Threshold",
        type: "text",
        defaultValue: "",
        placeholder: "Comparison value",
      },
    ],
  },
};
