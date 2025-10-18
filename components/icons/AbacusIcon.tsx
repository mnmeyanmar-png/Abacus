
import React from 'react';

export const AbacusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="3" width="20" height="18" rx="2" ry="2"></rect>
    <line x1="2" y1="9" x2="22" y2="9"></line>
    <line x1="6" y1="3" x2="6" y2="21"></line>
    <line x1="10" y1="3" x2="10" y2="21"></line>
    <line x1="14" y1="3" x2="14" y2="21"></line>
    <line x1="18" y1="3" x2="18" y2="21"></line>
    <circle cx="6" cy="6" r="1"></circle>
    <circle cx="6" cy="12" r="1"></circle>
    <circle cx="6" cy="15" r="1"></circle>
    <circle cx="6" cy="18" r="1"></circle>
    <circle cx="10" cy="12" r="1"></circle>
    <circle cx="10" cy="15" r="1"></circle>
    <circle cx="10" cy="18" r="1"></circle>
    <circle cx="14" cy="6" r="1"></circle>
    <circle cx="14" cy="12" r="1"></circle>
    <circle cx="14" cy="15" r="1"></circle>
    <circle cx="18" cy="12" r="1"></circle>
    <circle cx="18" cy="15" r="1"></circle>
    <circle cx="18" cy="18" r="1"></circle>
  </svg>
);
