"use client";
import React from 'react';
import { useChatStore } from '@/store/chat-store';
import { ArrowRight } from 'lucide-react';

interface ActionButtonProps {
  label: string;
  actionMessage: string;
  className?: string;
  showIcon?: boolean;
}

export function ActionButton({ label, actionMessage, className = "", showIcon = false }: ActionButtonProps) {
  const setOpen = useChatStore((state) => state.setOpen);
  
  return (
    <button 
      onClick={() => setOpen(true, actionMessage)}
      className={className}
    >
      {label} {showIcon && <ArrowRight className="w-3.5 h-3.5" />}
    </button>
  );
}
