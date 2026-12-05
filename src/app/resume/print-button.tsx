"use client"

import { Printer } from "lucide-react"

export function PrintButton() {
  return <button className="button primary-button" type="button" onClick={() => window.print()}><Printer size={17} /> Print Resume</button>
}
