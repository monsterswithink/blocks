"use client";

import React from "react";
import {
  VeltProvider as VeltSDKProvider,
  useIdentify,
  useLiveState,
} from "@veltdev/react";
import { useSession } from "next-auth/react";
import type { AuthUser } from "@/types/authuser";
import type { VeltUser } from "@/types/collaboration";

// VeltUser component remains the same
function VeltUser({ user }: { user: VeltUser }) {
  useIdentify({
    userId: user.userId,
    organizationId: user.organizationId,
    name: user.name,
    email: user.email,
    photoUrl: user.photoUrl,
    color: user.color,
    textColor: user.textColor,
  });
  return null;
}

export function VeltProvider({
  children,
  documentId,
  dataProviders,
}: VeltProviderProps) {
  const { data: session, status } = useSession();
  const apiKey = process.env.NEXT_PUBLIC_VELT_PUBLIC_KEY;

  if (!apiKey) {
    console.warn("NEXT_PUBLIC_VELT_PUBLIC_KEY is not set");
    return <>{children}</>;
  }

  // Handle loading and unauthenticated states
  if (status === "loading") {
    return <div>Loading session...</div>; // Or a simple loader
  }

  const authUser = session?.user as AuthUser | undefined;

  // If the user is not authenticated after loading, don't render Velt
  if (!authUser?.id) {
    return <>{children}</>;
  }

  // Create VeltUser object
  const veltUser: VeltUser = {
    userId: authUser.id,
    organizationId: "default-org",
    name: authUser.name || "Anonymous",
    email: authUser.email || "no-email@example.com",
    photoUrl: authUser.avatarUrl,
    color: "#6c63ff",
    textColor: "#ffffff",
  };

  return (
    <VeltSDKProvider
      apiKey={apiKey}
      documentId={documentId}
      dataProviders={dataProviders}
    >
      <VeltUser user={veltUser} />
      {children}
    </VeltSDKProvider>
  );
}

export { useLiveState };
