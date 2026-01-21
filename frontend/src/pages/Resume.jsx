import React, { useState } from 'react';

const Resume = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resumekapil.pdf';
    link.download = 'kapil_kariya_resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openInNewTab = () => {
    window.open('/resumekapil.pdf', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header with Actions */}
        <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-gray-900/20 to-gray-800/20 border border-white/5 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                My Resume
              </h1>
              <p className="text-gray-400 mt-1">Professional CV & Portfolio</p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleDownload}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:from-purple-700 hover:to-blue-700 active:scale-95 transition-all duration-300 flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                Download PDF
              </button>
              
              <button
                onClick={openInNewTab}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-gray-800/50 to-gray-900/50 text-white font-medium hover:from-gray-800/80 hover:to-gray-900/80 active:scale-95 transition-all duration-300 border border-white/10 flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
                Open in New Tab
              </button>
            </div>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="rounded-xl overflow-hidden border border-white/10 bg-gray-900/50">
          {/* Loading State */}
          {isLoading && (
            <div className="h-[600px] flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500 mx-auto mb-4"></div>
                <p className="text-gray-300">Loading resume...</p>
              </div>
            </div>
          )}

          {/* PDF Embed */}
          <div style={{ display: isLoading ? 'none' : 'block' }}>
            <iframe
              src="/resumekapil.pdf"
              title="Kapil Kariya Resume"
              className="w-full"
              style={{ 
                height: '800px',
                minHeight: '800px'
              }}
              onLoad={() => setIsLoading(false)}
            />
          </div>

          
        </div>
      </div>
    </div>
  );
};

export default Resume;