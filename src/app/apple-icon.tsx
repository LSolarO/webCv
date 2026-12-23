import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0F172A 0%, #090D1A 100%)",
          borderRadius: 38,
        }}
      >
        <svg viewBox="0 0 120 120" width="144" height="144" fill="none">
          <defs>
            <linearGradient id="g" x1="16" y1="18" x2="104" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10F5A4" />
              <stop offset="50%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <path d="M72 34L88 18M81 40L97 24M92 43L99 36" stroke="url(#g)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M36 98L48 86M46 101L55 92" stroke="url(#g)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M31 30V66C31 73.5 36.5 79 44 79H71" stroke="url(#g)" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="72" cy="79" r="5" fill="url(#g)" />
          <path d="M78 39H62C54.5 39 49 44 49 51C49 58 54.5 62 63 63.5L73 65.5C82 67 87 71.5 87 79C87 86.5 81 92 72 92H54" stroke="url(#g)" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M59 47L65 51.5L59 56M68 56H75" stroke="url(#g)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
