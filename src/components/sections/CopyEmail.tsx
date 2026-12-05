"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { site } from "@/data/site"

export function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <>
      <button className="button quiet-button magnetic" data-pointer type="button" onClick={copy}>
        {status === "copied" ? <Check size={17} /> : <Copy size={17} />}
        {status === "copied" ? "Copied" : "Copy email"}
      </button>
      <p className={status === "failed" ? "copy-error" : "sr-only"} role="status">
        {status === "copied" && "Email copied to clipboard."}
        {status === "failed" && "Could not copy automatically. Select and copy the address above."}
      </p>
    </>
  )
}
