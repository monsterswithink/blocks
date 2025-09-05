"use client";

import React from "react";
import {
  VeltProvider as VeltSDKProvider,
  useIdentify,
  useLiveState,
} from "@veltdev/react";
import { ProcessedProfile } from "@/types/processedprofile";
import { useSession } from "next-auth/react";
import type { AuthUser } from "@/types/auth";

interface VeltProviderProps {
  children: React.ReactNode;
  documentId?: string;
  dataProviders?: {
    resumeData?: ProcessedProfile;
  };
}

function VeltUser() {
  const { data: session } = useSession();

  const user = session?.user as AuthUser | undefined;

  useIdentify({
    uid: user?.id ?? "anonymous",
    displayName: user?.name ?? undefined,
    email: user?.email ?? undefined,
    photoURL: user?.avatarUrl ?? undefined,
  });

  return null;
}

export function VeltProvider({
  children,
  documentId,
  dataProviders,
}: VeltProviderProps) {
  const apiKey = process.env.NEXT_PUBLIC_VELT_PUBLIC_KEY;

  if (!apiKey) {
    console.warn("NEXT_PUBLIC_VELT_PUBLIC_KEY is not set");
    return <>{children}</>;
  }

  return (
    <VeltSDKProvider
      apiKey={apiKey}
      documentId={documentId}
      dataProviders={dataProviders}
    >
      <VeltUser />
      {children}
    </VeltSDKProvider>
  );
}

export { useLiveState };
