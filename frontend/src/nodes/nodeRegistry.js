// nodeRegistry.js
// Factory for creating node components from configurations

import { BaseNode } from './BaseNode';
import { nodeConfigs } from './nodeConfigs';

/**
 * Node Registry - Central system for managing all node types
 * 
 * This registry pattern provides:
 * 1. Single source of truth for all node configurations
 * 2. Dynamic node component generation
 * 3. Easy addition of new node types (just add to nodeConfigs)
 * 4. Consistent behavior across all nodes
 */

/**
 * Create a node component from a configuration
 * @param {string} nodeType - The type of node to create
 * @returns {Function} React component for the node
 */
export const createNodeComponent = (nodeType) => {
  return ({ id, data }) => {
    const config = nodeConfigs[nodeType];
    
    if (!config) {
      console.error(`Node type "${nodeType}" not found in registry`);
      return null;
    }
    
    return <BaseNode id={id} data={data} config={config} />;
  };
};

/**
 * Get all registered node types
 * @returns {Array} Array of node type objects with type, label, and config
 */
export const getAllNodeTypes = () => {
  return Object.keys(nodeConfigs).map(type => ({
    type,
    label: nodeConfigs[type].label,
    icon: nodeConfigs[type].icon,
    color: nodeConfigs[type].color
  }));
};

/**
 * Get configuration for a specific node type
 * @param {string} nodeType - The type of node
 * @returns {Object} Node configuration object
 */
export const getNodeConfig = (nodeType) => {
  return nodeConfigs[nodeType];
};

/**
 * Check if a node type exists in the registry
 * @param {string} nodeType - The type of node to check
 * @returns {boolean} True if node type exists
 */
export const isValidNodeType = (nodeType) => {
  return nodeType in nodeConfigs;
};

/**
 * Export all node components for React Flow
 * This creates an object where keys are node types and values are components
 */
export const nodeTypes = Object.keys(nodeConfigs).reduce((acc, nodeType) => {
  acc[nodeType] = createNodeComponent(nodeType);
  return acc;
}, {});
