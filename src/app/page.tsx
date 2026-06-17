'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import LandingView from '@/components/LandingView';

export default function LandingPage() {
  const router = useRouter();

  const handleViewDashboard = () => {
    // Navigate to the auth or dashboard route
    router.push('/auth/login');
  };

  return <LandingView onViewDashboard={handleViewDashboard} />;
}
