import { useState, useEffect } from "react";

export default function Toast({ message, duration = 3000 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <div style={{
      position: "fixed",
      top: "24px",
      right: "24px",
      background: "#18181b",
      color: "#fff",
      padding: "12px 20px",
      borderRadius: "10px",
      fontSize: "14px",
      zIndex: 9999,
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(-12px)",
      transition: "opacity 0.3s ease, transform 0.3s ease",
      pointerEvents: visible ? "auto" : "none",
    }}>
      {message}
    </div>
  );
}