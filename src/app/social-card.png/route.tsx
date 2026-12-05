import { ImageResponse } from "next/og"
import { site } from "@/data/site"

export const dynamic = "force-static"

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 70, backgroundColor: "#08090b", color: "#f5f5f5" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 760 }}>
          <div style={{ display: "flex", width: 68, height: 68, alignItems: "center", justifyContent: "center", border: "1px solid #8163bb", borderRadius: 13, backgroundColor: "#27203d", color: "#e7d9ff", fontSize: 27 }}>PC.</div>
          <div style={{ display: "flex", marginTop: 25, fontWeight: 700, fontSize: 74, lineHeight: 1.03, letterSpacing: "-.065em", flexDirection: "column" }}>
            <span>Priyansh</span><span style={{ color: "#cbbde6" }}>Chaurasiya</span>
          </div>
          <div style={{ color: "#ece7f4", fontSize: 27, marginTop: 22 }}>{site.primaryRole}</div>
          <div style={{ color: "#a1a1aa", fontSize: 21, marginTop: 15 }}>{site.location + " · " + site.availability}</div>
        </div>
        <div style={{ display: "flex", position: "absolute", right: 89, top: 125, width: 340, height: 380, backgroundColor: "#151321", border: "1px solid #695691", borderRadius: 24 }}>
          {["#7658be", "#4ea1cf", "#a486e8"].map((color, index) => (
            <div key={color} style={{ display: "flex", position: "absolute", top: 64 + 73 * index, left: 52, width: 235, height: 100, border: `2px solid ${color}`, borderRadius: 12, backgroundColor: "#211929", transform: "rotate(-13deg) skewX(21deg)" }}>
              <div style={{ display: "flex", margin: 13, flex: 1, border: `1px dashed ${color}`, borderRadius: 6 }} />
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
