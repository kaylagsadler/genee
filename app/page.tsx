'use client';

import Navbar from "./design-system/components/react/Navbar";
import { usePageVisible } from "./hooks/usePageVisible";

export default function Home() {
  const visible = usePageVisible();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-neutral-010)] font-sans">
      <Navbar visible={visible} />
    </div>
  );
}