import React from 'react';
import type { FileAttachment } from '../../types';

interface FilePreviewProps {
  file: FileAttachment;
}

export const FilePreview: React.FC<FilePreviewProps> = ({ file }) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const isImage = file.type.startsWith('image/');
  const isPDF = file.type === 'application/pdf';

  return (
    <div className="border border-gray-300 rounded-lg p-3 bg-gray-50 max-w-md">
      {isImage ? (
        <div>
          <img
            src={file.url}
            alt={file.name}
            className="max-w-full rounded mb-2"
            style={{ maxHeight: '300px' }}
          />
          <div className="flex items-center justify-between text-sm">
            <span className="truncate flex-1 text-slack-text">{file.name}</span>
            <span className="text-slack-textLight ml-2">{formatFileSize(file.size)}</span>
          </div>
        </div>
      ) : (
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0 w-12 h-12 bg-slack-active rounded flex items-center justify-center text-white font-bold">
            {isPDF ? '📄' : '📎'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slack-text truncate">{file.name}</p>
            <p className="text-xs text-slack-textLight">{formatFileSize(file.size)}</p>
          </div>
          <a
            href={file.url}
            download={file.name}
            className="flex-shrink-0 px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50"
          >
            Download
          </a>
        </div>
      )}
    </div>
  );
};
