import React from 'react';
import { useLocation } from 'react-router-dom';
import ToolLayout from '../../components/common/ToolLayout';
import { TOOLS } from '../../data/toolsData';

export default function VideoToAudio() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const tool = TOOLS.find((t) => t.path === normalizedPath) || TOOLS.find((t) => t.id === 'video-to-audio');
  return <ToolLayout tool={tool} />;
}
