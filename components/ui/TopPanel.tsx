import React, { useEffect, useState } from 'react';
import { Icon } from './Icon';

interface TopPanelProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const TopPanel: React.FC<TopPanelProps> = ({ title, onClose, children }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Mount animation
    const timer = setTimeout(() => setIsVisible(true), 10);

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleEsc);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Wait for animation to finish
  };

  return (
    <div
      className={`fixed top-16 left-0 right-0 z-30 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="panel-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-b-2xl shadow-2xl flex flex-col max-h-[calc(100vh-5rem)]">
          {/* Panel Header */}
          <div className="flex-shrink-0 p-5 border-b border-gray-200 flex items-start justify-between">
            <h2 id="panel-title" className="text-xl font-bold text-navy">{title}</h2>
            <button 
              onClick={handleClose} 
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Cerrar panel"
            >
              <Icon type="close" className="w-6 h-6"/>
            </button>
          </div>
          
          {/* Panel Content - Scrollable */}
          <div className="flex-grow p-6 overflow-y-auto">
              {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopPanel;
