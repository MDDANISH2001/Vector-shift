import axiosInstance from './axios';

/**
 * Parse pipeline and check if it's a DAG
 * @param {Array} nodes - Array of pipeline nodes
 * @param {Array} edges - Array of pipeline edges
 * @returns {Promise<{num_nodes: number, num_edges: number, is_dag: boolean}>}
 */
export const parsePipeline = async (nodes, edges) => {
  try {
    const response = await axiosInstance.post('/pipelines/parse', {
      nodes,
      edges,
    });
    return response.data;
  } catch (error) {
    // Re-throw with more context
    if (error.response) {
      throw new Error(`Server error: ${error.response.data.detail || error.response.statusText}`);
    } else if (error.request) {
      throw new Error('Cannot connect to backend. Make sure the server is running on http://localhost:8000');
    } else {
      throw new Error(`Request failed: ${error.message}`);
    }
  }
};
