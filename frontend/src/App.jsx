import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col bg-gradient-to-b from-black to-blue-950/20 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800/50 px-4 md:px-6 py-3 flex items-center justify-between bg-black/80 backdrop-blur-sm">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
          className="md:hidden p-2 hover:bg-neutral-800 rounded transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isDrawerOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-sm">V</span>
          </div>
          <h1 className="text-base md:text-lg font-semibold">VectorShift Pipeline</h1>
        </div>
        <div className="w-6 md:hidden"></div> {/* Spacer for centering */}
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Overlay for mobile drawer */}
        {isDrawerOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsDrawerOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed md:relative z-50 md:z-0
          w-64 h-full
          border-r border-blue-900/30
          bg-gradient-to-b from-neutral-950 to-blue-950/10
          transition-transform duration-300 ease-in-out
          ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <PipelineToolbar />
        </aside>

        {/* Canvas */}
        <main className="flex-1 relative bg-gradient-to-br from-neutral-900 to-blue-950/5">
          <PipelineUI />
          <SubmitButton />
        </main>
      </div>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={false}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        style={{
          zIndex: 9999,
        }}
        toastStyle={{
          backgroundColor: '#1f2937',
          border: '1px solid #374151',
          color: '#f3f4f6',
        }}
      />
    </div>
  );
}

export default App;
