import { NextResponse } from "next/server"
import { convex } from "@/lib/convex-client";
import { api } from "@/convex/_generated/api";

export async function POST(req: Request) {
  if (!convex) {
    return NextResponse.json({ error: "Convex URL not configured" }, { status: 500 });
  }
  const body = await req.json().catch(() => ({}))
  const amount = Number(body?.amount ?? 0)
  const note = String(body?.note ?? "Execute Payment")
  const userAddress = String(body?.userAddress ?? "0x...")

  const txId = `0x${Math.random().toString(16).slice(2, 42)}`
  const explorerUrl = `https://explorer.usc-testnet2.creditcoin.network/tx/${txId}`

  try {
    await convex.mutation(api.merchants.insertTransaction, {
      userAddress,
      title: note,
      amount,
      asset: 'USDC',
      category: 'spend',
      status: 'verified',
      txHash: txId
    })
  } catch (err1: any) {
    console.error("Failed to log transaction", e)
  }

  return NextResponse.json({ txId, explorerUrl })
}
