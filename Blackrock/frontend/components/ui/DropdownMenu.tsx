import * as React from 'react';

export const DropdownMenu: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="dropdown-menu">{children}</div>
);

export const DropdownMenuTrigger: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <button className="dropdown-menu-trigger">{children}</button>
);

export const DropdownMenuContent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="dropdown-menu-content">{children}</div>
);

export const DropdownMenuItem: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
  <div className="dropdown-menu-item" onClick={onClick} tabIndex={0} role="menuitem">
    {children}
  </div>
);