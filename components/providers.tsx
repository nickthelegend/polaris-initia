"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"
import dynamic from "next/dynamic"
import { ConvexClientProvider } from "./convex-client-provider"

const InitiaWalletProvider = dynamic(
  () => import("./initia-wallet-provider"),
  { ssr: false }
)

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <ConvexClientProvider>
        <InitiaWalletProvider>
          {children}
        </InitiaWalletProvider>
      </ConvexClientProvider>
    </QueryClientProvider>
  )
}
