"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";

export default function Page() {
  const [accepted, setAccepted] = useState(false);

  // No button behavior
  const [noScale, setNoScale] = useState(1);
  const [noDisabled, setNoDisabled] = useState(false);
  const [noLabel, setNoLabel] = useState("No");
  const [noAttempts, setNoAttempts] = useState(0);

  const teasingLabels = useMemo(
    () => ["No", "Are you sure?", "Really?", "Pls 😭", "C’mon 🥺", "Ok fine…"],
    []
  );

  // Decide which GIF to show
  const currentGif = useMemo(() => {
    if (accepted || noDisabled) return "/happy.gif";
    if (noAttempts >= 2) return "/crying.gif";
    if (noAttempts >= 1) return "/sad.gif";
    return "/kissing.gif";
  }, [accepted, noDisabled, noAttempts]);

  function celebrate() {
    confetti({
      particleCount: 160,
      spread: 85,
      origin: { y: 0.7 },
    });
  }

  function shrinkNoButton() {
    if (noDisabled || accepted) return;

    setNoAttempts((prev) => prev + 1);

    const nextScale = noScale * 0.78;

    if (nextScale < 0.35) {
      setNoScale(0.3);
      setNoLabel("…");
      setNoDisabled(true);
      return;
    }

    setNoScale(nextScale);

    const progress = 1 - nextScale;
    const idx = Math.min(
      teasingLabels.length - 1,
      Math.floor(progress * teasingLabels.length)
    );
    setNoLabel(teasingLabels[idx]);
  }

  useEffect(() => {
    if (accepted) celebrate();
  }, [accepted]);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 24,
        background: "linear-gradient(180deg, #ffe4ef 0%, #fff 60%)",
        color: "#000", // FORCE BLACK TEXT
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
      }}
    >
      <div
        style={{
          width: "min(720px, 100%)",
          background: "rgba(255,255,255,0.95)",
          border: "1px solid rgba(0,0,0,0.08)",
          borderRadius: 24,
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          padding: 24,
          color: "#000",
        }}
      >
        <div style={{ display: "grid", placeItems: "center", gap: 14 }}>
          <Image
            src={currentGif}
            alt="Valentine gif"
            width={320}
            height={320}
            priority
            style={{ borderRadius: 18 }}
          />

          {!accepted ? (
            <>
              <h1 style={{ margin: 0, fontSize: 34, textAlign: "center", color: "#000" }}>
                Joleen will you be my Valentine?
              </h1>
              <p style={{ margin: 0, opacity: 0.8, textAlign: "center", color: "#000" }}>
                {noDisabled
                  ? "No choice now 😇"
                  : noAttempts === 0
                  ? "(Be honest… but also choose wisely 😘)"
                  : noAttempts === 1
                  ? "That hurt 😔"
                  : "PLEASEEE 😭"}
              </p>
            </>
          ) : (
            <>
              <h1 style={{ margin: 0, fontSize: 36, textAlign: "center", color: "#000" }}>
                YAY!!! I love you my nugget! ❤️
              </h1>
              <p style={{ margin: 0, opacity: 0.8, textAlign: "center", color: "#000" }}>
                (I knew you would say yes!)
              </p>
            </>
          )}
        </div>

        {/* Buttons */}
        {!accepted && (
          <div
            style={{
              marginTop: 22,
              height: 280,
              position: "relative",
              borderRadius: 18,
              background: "rgba(255, 192, 203, 0.2)",
              border: "1px dashed rgba(0,0,0,0.15)",
              overflow: "hidden",
            }}
          >
            {/* YES button */}
            <button
              onClick={() => setAccepted(true)}
              style={{
                position: "absolute",
                left: "50%",
                top: "42%",
                transform: "translate(-50%, -50%)",
                padding: "14px 22px",
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                fontSize: 18,
                fontWeight: 700,
                background: "#ff4d88",
                color: "#fff",
                boxShadow: "0 10px 20px rgba(255, 77, 136, 0.35)",
              }}
            >
              Yes 
            </button>

            {/* NO button (click/tap only, shrinks) */}
            <button
              onClick={shrinkNoButton}
              onTouchStart={shrinkNoButton}
              disabled={noDisabled}
              style={{
                position: "absolute",
                left: "50%",
                top: "64%",
                transform: `translate(-50%, -50%) scale(${noScale})`,
                padding: "12px 18px",
                borderRadius: 999,
                border: "1px solid rgba(0,0,0,0.25)",
                background: "#fff",
                cursor: noDisabled ? "not-allowed" : "pointer",
                fontSize: 16,
                fontWeight: 600,
                color: "#000",
                opacity: noDisabled ? 0 : 1,
                transition: "transform 0.2s ease, opacity 0.25s ease",
                userSelect: "none",
                pointerEvents: noDisabled ? "none" : "auto",
              }}
            >
              {noLabel}
            </button>

            <div
              style={{
                position: "absolute",
                bottom: 12,
                left: 12,
                right: 12,
                opacity: 0.75,
                fontSize: 13,
                textAlign: "center",
                color: "#000",
              }}
            >
              Click no for fun LOL
            </div>
          </div>
        )}

        {/* Replay */}
        {accepted && (
          <div style={{ display: "grid", placeItems: "center", marginTop: 18 }}>
            <button
              onClick={() => {
                setAccepted(false);
                setNoScale(1);
                setNoDisabled(false);
                setNoLabel("No");
                setNoAttempts(0);
              }}
              style={{
                padding: "10px 16px",
                borderRadius: 999,
                border: "1px solid rgba(0,0,0,0.25)",
                background: "#fff",
                cursor: "pointer",
                fontWeight: 600,
                color: "#000",
              }}
            >
              Replay ↺
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
