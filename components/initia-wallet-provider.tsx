"use client"

import { WalletWidgetProvider } from "@initia/react-wallet-widget"
import { ReactNode } from "react"

export default function InitiaWalletProvider({ children }: { children: ReactNode }) {
  return (
    <WalletWidgetProvider chainId="initiatestnet-1">
      {children}
    </WalletWidgetProvider>
  )
}
