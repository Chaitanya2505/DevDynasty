import React from 'react';

export default function PageTransition({ children }) {
  // We add 'min-h-screen' here to ensure the layout holds its shape
  // even while the content is invisible (opacity: 0).
  return (
    <div className="animate-page-enter w-full min-h-screen bg-[#EDD8B4]">
      {children}
    </div>
  );
}