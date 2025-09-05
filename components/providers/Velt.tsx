"use client";

import React from "react";
import {
  VeltProvider as VeltSDKProvider,
  useIdentify,
  useLiveState,
} from "@veltdev/react";
import { useSession } from "next-auth/react";
import type { AuthUser } from "@/types/authuser";

interface VeltProviderProps {
  children: React.ReactNode;
  documentId?: string;
  dataProviders?: any;
}

function VeltUser({ user }: { user: AuthUser }) {
  useIdentify({
    uid: user.id,
    displayName: user.name || undefined,
    email: user.email || undefined,
    photoURL: user.avatarUrl || undefined,
  });

  return null;
}

export function VeltProvider({
  children,
  documentId,
  dataProviders,
}: VeltProviderProps) {
  const { data: session } = useSession();
  const apiKey = process.env.NEXT_PUBLIC_VELT_PUBLIC_KEY;

  if (!apiKey) {
    console.warn("NEXT_PUBLIC_VELT_PUBLIC_KEY is not set");
    return <>{children}</>;
  }

  const user = session?.user as AuthUser | undefined;

  return (
    <VeltSDKProvider
      apiKey={apiKey}
      documentId={documentId}
      dataProviders={dataProviders}
    >
      {user && <VeltUser user={user} />}
      {children}
    </VeltSDKProvider>
  );
}

export { useLiveState };
