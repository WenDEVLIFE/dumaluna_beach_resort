export default function Home() {
  return (
    <div className="site-container" style={{ paddingBlock: "clamp(5rem, 14vw, 10rem)" }}>
      <p style={{ color: "var(--color-ocean-dark)", fontSize: "0.75rem", fontWeight: 600 }}>
        Phase 3 shell in progress
      </p>
      <h1
        style={{
          maxWidth: "12ch",
          margin: "0.5rem 0 1.5rem",
          fontFamily: "var(--font-display)",
          fontSize: "clamp(3.5rem, 10vw, 7rem)",
          fontWeight: 400,
          lineHeight: 0.95,
        }}
      >
        Where the ocean meets tranquility.
      </h1>
      <p style={{ maxWidth: "38rem", color: "var(--color-muted)", fontSize: "1.125rem" }}>
        Dumaluna Beach Resort is a fictional coastal hospitality concept, being shaped as a calm,
        editorial portfolio experience.
      </p>
    </div>
  );
}
