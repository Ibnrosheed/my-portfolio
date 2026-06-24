import React from 'react';
import * as Lucide from 'lucide-react';

interface DynamicIconProps {
  name: string;
  size?: number;
  className?: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, size = 20, className }) => {
  // Map specific names to avoid missing icons
  let IconComponent = (Lucide as any)[name];

  if (!IconComponent) {
    // Custom fallbacks for common names
    switch (name) {
      case 'FileHtml':
        IconComponent = Lucide.FileCode || Lucide.Code;
        break;
      case 'FileCss':
        IconComponent = Lucide.FileCode || Lucide.Layers;
        break;
      case 'FileCode2':
        IconComponent = Lucide.FileCode || Lucide.Code2;
        break;
      case 'SquareCode':
        IconComponent = Lucide.Code2 || Lucide.Terminal;
        break;
      case 'Atom':
        IconComponent = Lucide.Atom || Lucide.Binary;
        break;
      case 'Box':
        IconComponent = Lucide.Box || Lucide.Container;
        break;
      default:
        IconComponent = Lucide.Code;
    }
  }

  return <IconComponent size={size} className={className} />;
};
