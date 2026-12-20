import useSWR from 'swr';import {cloudFetch} from '@/cloud';
import React from "react";

export default function AuditLogLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="w-48 h-8 rounded skeleton" />
      <div className="h-80 rounded-2xl skeleton" />
    </div>
  );
}



