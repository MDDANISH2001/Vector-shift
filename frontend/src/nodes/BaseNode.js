// BaseNode.js
// Reusable base component for all node types

import { Handle, Position } from 'reactflow';
import { useState } from 'react';

/**
 * BaseNode - A flexible, reusable node component
 * 
 * @param {string} id - Unique node identifier
 * @param {object} data - Node data passed from React Flow
 * @param {object} config - Node configuration (from registry)
 */
export const BaseNode = ({ id, data, config }) => {
  // Initialize state for all fields defined in config
  const [fieldValues, setFieldValues] = useState(() => {
    const initialState = {};
    config.fields?.forEach(field => {
      initialState[field.name] = data?.[field.name] || field.defaultValue || '';
    });
    return initialState;
  });

  // Handle field value changes
  const handleFieldChange = (fieldName, value) => {
    setFieldValues(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  // Render different field types
  const renderField = (field) => {
    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            value={fieldValues[field.name]}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            className="nodrag w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder={field.placeholder}
          />
        );
      
      case 'select':
        return (
          <select
            value={fieldValues[field.name]}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            className="nodrag w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {field.options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      
      case 'textarea':
        return (
          <textarea
            value={fieldValues[field.name]}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            className="nodrag w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
            placeholder={field.placeholder}
            rows={field.rows || 2}
          />
        );
      
      case 'number':
        return (
          <input
            type="number"
            value={fieldValues[field.name]}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            className="nodrag w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder={field.placeholder}
            min={field.min}
            max={field.max}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-md border-2 ${config.className || ''}`}
      style={{ 
        minWidth: config.width || 200, 
        minHeight: config.height || 80,
        borderColor: config.color || '#000'
      }}
    >
      {/* Render input handles */}
      {config.inputs?.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{
            top: config.inputs.length > 1 
              ? `${((index + 1) * 100) / (config.inputs.length + 1)}%`
              : '50%',
            background: config.color || '#555'
          }}
          className="w-3 h-3 border-2 border-white"
        />
      ))}

      {/* Node header */}
      <div 
        className="px-3 py-2 rounded-t-md font-semibold text-sm text-white"
        style={{ backgroundColor: config.color || '#666' }}
      >
        {config.icon && <span className="mr-2">{config.icon}</span>}
        {config.label}
      </div>

      {/* Node content */}
      <div className="px-3 py-2 space-y-2">
        {config.description && (
          <p className="text-xs text-gray-600 mb-2">{config.description}</p>
        )}
        
        {config.fields?.map(field => (
          <div key={field.name} className="space-y-1">
            <label className="block text-xs font-medium text-gray-700">
              {field.label}:
            </label>
            {renderField(field)}
          </div>
        ))}
      </div>

      {/* Render output handles */}
      {config.outputs?.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{
            top: config.outputs.length > 1 
              ? `${((index + 1) * 100) / (config.outputs.length + 1)}%`
              : '50%',
            background: config.color || '#555'
          }}
          className="w-3 h-3 border-2 border-white"
        />
      ))}
    </div>
  );
};
