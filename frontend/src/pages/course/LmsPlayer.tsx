import { useParams } from 'react-router-dom';

export const LmsPlayer = () => {
  const { id } = useParams();

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Video Player Area */}
      <div className="flex-1 flex flex-col bg-black">
        <div className="w-full aspect-video bg-gray-900 flex items-center justify-center border-b border-dark-border">
          <p className="text-gray-500 flex flex-col items-center gap-2">
            <span className="text-6xl">▶</span>
            <span>Video Player Placeholder</span>
          </p>
        </div>
        
        <div className="p-8 flex-1 overflow-y-auto bg-dark-bg">
          <h1 className="text-3xl font-display font-bold mb-4">1. Introduction to React</h1>
          <p className="text-gray-400 mb-8">
            In this lesson, we will cover the basics of React, JSX, and component architecture.
          </p>
          
          <div className="flex gap-4">
            <button className="btn-secondary">Previous Lesson</button>
            <button className="btn-primary">Next Lesson</button>
          </div>
        </div>
      </div>

      {/* Course Curriculum Sidebar */}
      <div className="w-80 bg-dark-card border-l border-dark-border flex-shrink-0 flex flex-col">
        <div className="p-4 border-b border-dark-border">
          <h2 className="font-bold text-lg">Course Content</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          <div>
            <h3 className="font-bold text-gray-300 mb-2">Module 1: Getting Started</h3>
            <ul className="space-y-2">
              <li className="p-3 bg-primary/20 border border-primary text-primary-light rounded cursor-pointer">
                1. Introduction to React
              </li>
              <li className="p-3 hover:bg-white/5 rounded cursor-pointer text-gray-400">
                2. Environment Setup
              </li>
              <li className="p-3 hover:bg-white/5 rounded cursor-pointer text-gray-400">
                3. Your First Component
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-gray-300 mb-2">Module 2: State & Props</h3>
            <ul className="space-y-2">
              <li className="p-3 hover:bg-white/5 rounded cursor-pointer text-gray-400">
                4. Understanding State
              </li>
              <li className="p-3 hover:bg-white/5 rounded cursor-pointer text-gray-400">
                5. Passing Props
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};
