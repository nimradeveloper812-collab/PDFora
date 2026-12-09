import React from 'react';
import { useLocation } from 'react-router-dom';
import ToolLayout from '../../components/common/ToolLayout';
import { TOOLS } from '../../data/toolsData';

export default function VideoConverter({ defaultFormat }) {
  const { pathname } = useLocation();
  const tool = TOOLS.find((t) => t.path === pathname) || TOOLS.find((t) => t.id === 'video-converter');
  return <ToolLayout tool={tool} defaultFormat={defaultFormat} />;
}
