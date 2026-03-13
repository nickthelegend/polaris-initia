"use client"

import { useWallet, useAddress } from "@initia/react-wallet-widget"
import { Button } from "@/components/ui/button"
import { LogOut, Wallet } from "lucide-react"

export function ConnectWalletButton() {
  const { onboard, view, disconnect } = useWallet()
  const address = useAddress()

  if (address) {
    return (
      <div className="flex items-center gap-2">
        <span 
          onClick={() => view()}
          className="cursor-pointer text-xs bg-primary/15 px-3 py-1.5 rounded-full font-mono whitespace-nowrap hover:bg-primary/20 transition-colors"
        >
          {shortAddress(address)}
        </span>
        <Button
          size="sm"
          variant="secondary"
          className="rounded-full whitespace-nowrap"
          onClick={() => disconnect()}
        >
          <LogOut className="h-4 w-4 mr-1" />
          Disconnect
        </Button>
      </div>
    )
  }

  return (
    <Button
      size="sm"
      className="rounded-full whitespace-nowrap font-bold"
      onClick={() => onboard()}
    >
      <Wallet className="h-4 w-4 mr-1.5" />
      Connect Wallet
    </Button>
  )
}

function shortAddress(a: string) {
  return a.length > 10 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a
}
