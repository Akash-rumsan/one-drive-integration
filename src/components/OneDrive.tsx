"use client";
import { SessionProvider } from 'next-auth/react';
import OneDriveExplorer from '../components/OneDriveExplorer';

export default function OneDrivePage() {
  return (
    <SessionProvider>
      <div>
        <h1>OneDrive Integration</h1>
        <OneDriveExplorer />
      </div>
    </SessionProvider>
  );
}
