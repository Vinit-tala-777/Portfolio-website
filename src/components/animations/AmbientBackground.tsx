export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Deep dark base canvas */}
      <div className="absolute inset-0 bg-[#080511]" />

      {/* Top right hero purple radial glow */}
      <div
        className="absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full blur-[140px] opacity-30"
        style={{
          background: "radial-gradient(circle, #7e22ce 0%, #3b0764 70%, transparent 100%)",
        }}
      />

      {/* Center left ambient glow */}
      <div
        className="absolute top-1/3 -left-48 h-[550px] w-[550px] rounded-full blur-[160px] opacity-25"
        style={{
          background: "radial-gradient(circle, #6366f1 0%, #431407 0%, #3b0764 60%, transparent 100%)",
        }}
      />

      {/* Bottom right contact section glow */}
      <div
        className="absolute bottom-10 right-10 h-[500px] w-[500px] rounded-full blur-[150px] opacity-25"
        style={{
          background: "radial-gradient(circle, #9333ea 0%, #581c87 60%, transparent 100%)",
        }}
      />

      {/* Subtle fine dot grid overlay for high-tech developer texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(rgba(216, 180, 254, 0.9) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  )
}
