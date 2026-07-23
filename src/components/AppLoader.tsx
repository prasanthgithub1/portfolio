"use client";

import { useEffect, useState } from "react";

export default function AppLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;
  return (
    <div className="app-loader" aria-label="Loading portfolio">
      <div className="loader-mark">HP</div>
      <div className="loader-line"><span /></div>
    </div>
  );
}
