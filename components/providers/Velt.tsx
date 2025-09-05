"use client";

import React from "react";
import {
  VeltProvider as VeltSDKProvider,
  useIdentify,
  useLiveState,
} from "@veltdev/react";
import { useSession } from "next-auth/react";
import type { AuthUser } from "@/types/authuser";
import type { VeltUser, VeltProviderProps } from "@/types/collaboration";

// VeltUser component now checks for userId before identifying
function VeltUser({ user }: { user: VeltUser }) {
  // Only call useIdentify if the essential user ID is present
  if (user?.userId) {
    useIdentify({
      userId: user.userId,
      organizationId: user.organizationId,
      name: user.name,
      email: user.email,
      photoUrl: user.photoUrl,
      color: user.color,
      textColor: user.textColor,
    });
  }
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
    console.warn("Velt API key is not configured.");
    return <>{children}</>;
  }

  if (status === "loading") {
    return <div>Loading session...</div>; // Or a more sophisticated skeleton loader
  }

  const authUser = session?.user as AuthUser & { public_identifier?: string };

  // If the user is not authenticated or doesn't have the public_identifier,
  // render children without Velt context.
  if (!authUser?.public_identifier) {
    console.warn("Velt user cannot be identified. Missing public_identifier.");
    return <>{children}</>;
  }

  // Create VeltUser object using the correct public_identifier
  const veltUser: VeltUser = {
    userId: authUser.public_identifier,
    organizationId: "default-org", // Or dynamically assigned if available
    name: authUser.name || "Anonymous User",
    email: authUser.email || "no-email@example.com",
    photoUrl: authUser.avatarUrl, // This should now be correctly populated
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
