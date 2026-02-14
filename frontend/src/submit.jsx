// submit.js

import { useStore } from "./store";
import { parsePipeline } from "./api/pipelineService";
import { toast } from "react-toastify";
import { FiCheckCircle, FiAlertCircle, FiLoader } from "react-icons/fi";
import { useState } from "react";

export const SubmitButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    // Validation: Check if pipeline is empty
    if (nodes.length === 0) {
      toast.warn("Pipeline is empty! Add some nodes before submitting.", {
        icon: <FiAlertCircle className="text-yellow-500" />,
        autoClose: false,
      });
      return;
    }

    setIsLoading(true);

    try {
      // Call backend API
      const result = await parsePipeline(nodes, edges);

      // Show success toast with results
      toast.success(
        <div className="space-y-2">
          <div className="font-semibold text-base">
            Pipeline Analysis Complete!
          </div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-300">Number of Nodes:</span>
              <span className="font-medium text-blue-400">
                {result.num_nodes}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Number of Edges:</span>
              <span className="font-medium text-blue-400">
                {result.num_edges}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Is DAG:</span>
              <span
                className={`font-medium ${result.is_dag ? "text-green-400" : "text-red-400"}`}
              >
                {result.is_dag ? "✓ Yes" : "✗ No"}
              </span>
            </div>
          </div>
        </div>,
        {
          icon: <FiCheckCircle className="text-green-500" />,
          autoClose: false,
        },
      );
    } catch (error) {
      // Show error toast
      toast.error(
        <div>
          <div className="font-semibold mb-1">Submission Failed</div>
          <div className="text-sm text-gray-300">{error.message}</div>
        </div>,
        {
          icon: <FiAlertCircle className="text-red-500" />,
          autoClose: false,
        },
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2">
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-br from-white to-gray-400 text-black text-sm md:text-base font-medium rounded-lg hover:bg-blue-50 transition-colors shadow-lg shadow-blue-500/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      >
        {isLoading && <FiLoader className="animate-spin" />}
        {isLoading ? "Analyzing..." : "Submit"}
      </button>
    </div>
  );
};
