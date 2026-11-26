import { ImageResponse } from "next/og"

export const alt = "Hariom Kashyap"

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "white",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        flexDirection: "column",
        padding: "0 4rem",
      }}
    >
      <span
        style={{
          fontSize: 128,
        }}
      >
        Hariom Kashyap
      </span>
      <span
        style={{
          fontSize: "84px",
          color: "#444444",
        }}
      >
        Frontend Engineer
      </span>
    </div>
  )
}
