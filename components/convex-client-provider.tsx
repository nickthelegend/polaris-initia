"use client";

import { ReactNode } from "react";
import { ConvexReactClient } from "convex/react";
import { ConvexProvider } from "convex/react";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
const convex = convexUrl ? new ConvexReactClient(convexUrl) : null;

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
        <ConvexProvider client={convex}>
            {children}
        </ConvexProvider>
    );
}
