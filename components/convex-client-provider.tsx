"use client";

import { ReactNode } from "react";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithAuth, ConvexProvider } from "convex/react";
import { usePrivy } from "@privy-io/react-auth";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
const convex = convexUrl ? new ConvexReactClient(convexUrl) : null;

// Helper to provide OAuth/JWT integration with Privy
function usePrivyAuth() {
    const { authenticated, getAccessToken } = usePrivy();

    return {
        isLoading: !authenticated,
        isAuthenticated: authenticated,
        fetchAccessToken: async ({ forceRefreshToken }: { forceRefreshToken: boolean }) => {
            try {
                const token = await getAccessToken();
                return token;
            } catch (e) {
                console.error("Failed to fetch access token", e);
                return null;
            }
        },
    };
}

export function ConvexClientProvider({ children }: { children: ReactNode }) {
    if (!convex) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[200px] p-6 bg-destructive/10 border border-destructive/20 rounded-2xl text-destructive font-mono">
                <span className="text-lg font-black mb-2 uppercase tracking-tighter">CONVEX_LINK_FAILED</span>
                <p className="text-xs opacity-70 text-center max-w-sm mb-4">
                    The environment variable <code className="bg-destructive/10 px-1 rounded">NEXT_PUBLIC_CONVEX_URL</code> is missing.
                    Please run <code className="bg-destructive/10 px-1 rounded">npx convex dev</code> or add it to your <code className="bg-destructive/10 px-1 rounded">.env.local</code>.
                </p>
                <div className="w-full h-px bg-destructive/20 mb-4" />
                <div className="w-full opacity-30 pointer-events-none grayscale">
                    {children}
                </div>
            </div>
        );
    }
    return (
        <ConvexProviderWithAuth client={convex} useAuth={usePrivyAuth}>
            {children}
        </ConvexProviderWithAuth>
    );
}
