"use client"

import { WalletWidgetProvider } from "@initia/react-wallet-widget"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <WalletWidgetProvider chainId="initiatestnet-1">
        {children}
      </WalletWidgetProvider>
    </QueryClientProvider>
  )
}
