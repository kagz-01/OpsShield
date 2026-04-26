"use client";

import React from 'react';
import { 
  Shield, 
  LayoutDashboard, 
  ShieldCheck, 
  Activity, 
  Settings, 
  Database, 
  ExternalLink 
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: 'Overview', href: '/', icon: LayoutDashboard },
  { name: 'Scan Results', href: '/scans', icon: Activity },
  { name: 'Blockchain Proofs', href: '/proofs', icon: ShieldCheck },
  { name: 'Registry', href: '/registry', icon: Database },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen glass border-r flex flex-col p-4 space-y-8 fixed left-0 top-0">
      <div className="flex items-center space-x-3 px-2">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Shield className="w-6 h-6 text-primary" />
        </div>
        <span className="font-bold text-xl tracking-tight text-white">OpsShield</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-primary/10 text-primary glow-primary" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                isActive ? "text-primary" : "text-slate-400 group-hover:text-white"
              )} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-slate-800 space-y-4">
        <div className="px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-800">
          <p className="text-xs text-slate-500 uppercase font-bold mb-2">Network Status</p>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-slate-300">Local Node Active</span>
          </div>
        </div>
        <button className="flex items-center space-x-2 text-slate-400 hover:text-white text-sm px-2 w-full transition-colors">
          <ExternalLink className="w-4 h-4" />
          <span>Documentation</span>
        </button>
      </div>
    </div>
  );
}
