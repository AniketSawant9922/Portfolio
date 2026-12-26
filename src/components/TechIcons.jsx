import React from 'react';
import {
  Boxes,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers,
  Workflow,
} from 'lucide-react';

export function TechGlyph({ id, className = 'w-5 h-5' }) {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M8.5 16.5C8.5 16.5 7 17.4 9.6 17.8C12.7 18.2 14.3 18.1 17.2 17.5C17.2 17.5 18 18 19.1 18.4C12.4 21.3 4 18.2 8.5 16.5Z"
            fill="#F59E0B"
          />
          <path
            d="M7.6 13.7C7.6 13.7 5.9 14.9 8.5 15.2C12 15.6 14.8 15.6 19.5 14.7C19.5 14.7 20.1 15.3 21 15.6C12.9 18 4 15.8 7.6 13.7Z"
            fill="#EA580C"
          />
          <path
            d="M13.5 9.8C15 11.5 13.1 13 13.1 13C13.1 13 16.9 11.1 15.1 8.7C13.5 6.5 12.2 5.4 16.1 2.5C16.1 2.5 8.9 4.3 12.3 8.2C12.7 8.7 13.1 9.3 13.5 9.8Z"
            fill="#F59E0B"
          />
          <path
            d="M18.7 19.8C12.1 21.1 4.2 19.9 6.5 18.4C7.2 18 8.3 18.3 8.3 18.3C6.8 17.2 3.1 19.4 9.9 20.8C15.9 22 20.8 20.1 19.6 19.4C19.3 19.6 19 19.7 18.7 19.8Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z" fill="#E34F26" />
          <path d="M12 4.5V19.9L17.2 18.4L18.4 4.5H12Z" fill="#EF652A" />
          <path
            d="M7.5 7.5H16.5L16.3 9.5H9.6L9.8 11.6H16.1L15.6 17L12 18L8.4 17L8.1 14H10.1L10.3 15.4L12 15.9L13.7 15.4L13.9 13.5H7.9L7.5 7.5Z"
            fill="white"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z" fill="#1572B6" />
          <path d="M12 4.5V19.9L17.2 18.4L18.4 4.5H12Z" fill="#33A9DC" />
          <path
            d="M7.5 7.5H16.5L16.3 9.5H11.8L16.1 11.4L15.6 17L12 18L8.4 17L8.1 14H10.1L10.3 15.4L12 15.9L13.7 15.4L13.9 13.2H8L7.8 11.3L12.1 9.5H7.7L7.5 7.5Z"
            fill="white"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <path
            d="M11.2 16.9C11.2 18.2 10.4 18.9 9.2 18.9C8.3 18.9 7.6 18.4 7.3 17.7L8.6 16.9C8.8 17.3 9 17.5 9.3 17.5C9.7 17.5 9.9 17.3 9.9 16.6V11.8H11.2V16.9ZM16.8 17C16.8 18.2 15.8 18.9 14.4 18.9C13.2 18.9 12.3 18.3 11.9 17.4L13.2 16.6C13.5 17.1 13.8 17.5 14.4 17.5C14.9 17.5 15.3 17.3 15.3 16.9C15.3 16.5 14.9 16.3 14.1 16L13.7 15.8C12.6 15.3 12 14.7 12 13.6C12 12.5 12.9 11.7 14.2 11.7C15.2 11.7 15.9 12.1 16.4 12.9L15.2 13.7C14.9 13.2 14.6 13 14.2 13C13.7 13 13.4 13.3 13.4 13.6C13.4 14 13.7 14.2 14.5 14.5L14.9 14.7C16.2 15.2 16.8 15.8 16.8 17Z"
            fill="#0B0D12"
          />
        </svg>
      );
    case 'sql':
      return <Database className={`${className} text-sky-400`} />;
    case 'git':
      return <GitBranch className={`${className} text-[#F05032]`} />;
    case 'oop':
      return <Boxes className={`${className} text-amber-400`} />;
    case 'dsa':
      return <Braces className={`${className} text-emerald-400`} />;
    case 'sdlc':
      return <Workflow className={`${className} text-orange-400`} />;
    case 'layers':
      return <Layers className={`${className} text-amber-400`} />;
    default:
      return <Code2 className={`${className} text-amber-400`} />;
  }
}
