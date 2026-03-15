import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function DownloadButton({ fileType, downloadUrl }) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `book.${fileType.toLowerCase()}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      await new Promise(resolve => setTimeout(resolve, 1500));
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const getIconName = () => {
    switch (fileType.toUpperCase()) {
      case 'PDF':
        return 'FileText';
      case 'EPUB':
        return 'BookOpen';
      default:
        return 'Download';
    }
  };

  const getButtonText = () => {
    if (isDownloading) return 'Downloading...';
    return `Download ${fileType.toUpperCase()}`;
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isDownloading}
      className={`
        relative inline-flex items-center justify-center gap-3
        px-6 py-3 rounded-2xl font-medium text-sm md:text-base
        transition-all duration-300 ease-out
        transform hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-offset-2
        shadow-[0_0_20px_rgba(94,106,210,0.3)]
        hover:shadow-[0_0_30px_rgba(94,106,210,0.5)]
        bg-[#5E6AD2] text-white
        hover:bg-[#4A58C0]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        dark:bg-[#5E6AD2] dark:text-white
        dark:hover:bg-[#4A58C0]
        dark:shadow-[0_0_20px_rgba(94,106,210,0.4)]
        dark:hover:shadow-[0_0_35px_rgba(94,106,210,0.6)]
      `}
    >
      <span className="relative z-10 flex items-center gap-2">
        <Icon 
          name={getIconName()} 
          className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" 
        />
        {getButtonText()}
      </span>
      
      {isDownloading && (
        <div className="absolute inset-0 bg-white bg-opacity-20 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse" />
        </div>
      )}
    </button>
  );
}