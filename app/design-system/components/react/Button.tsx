'use client';

import { useRef, useEffect } from 'react';
import '../button.css';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary';
  label: string;
  iconRight?: React.ReactNode;
  onClick?: () => void;
}

export default function Button({ variant = 'primary', label, iconRight, onClick }: ButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const isTertiary = variant === 'tertiary';
  const labelRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isTertiary || !btnRef.current || !fillRef.current) return;

    const btn = btnRef.current;
    const fill = fillRef.current;

    const bw = btn.offsetWidth;
    const bh = btn.offsetHeight;
    const diagonal = Math.sqrt(bw * bw + bh * bh);
    const scale = (diagonal / 10) * 1.1;

    const onEnter = () => {
      fill.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.1s ease';
      fill.style.transform = `translate(-50%, -50%) scale(${scale})`;
      fill.style.opacity = '1';
      if (labelRef.current) labelRef.current.style.color = 'var(--color-neutral-010)';
      if (iconRef.current) iconRef.current.style.color = 'var(--color-neutral-010)';
    };

    const onLeave = () => {
      fill.style.transition = 'opacity 0.45s ease';
      fill.style.opacity = '0';
      if (labelRef.current) labelRef.current.style.color = '';
      if (iconRef.current) iconRef.current.style.color = '';
      setTimeout(() => {
        fill.style.transition = 'none';
        fill.style.transform = 'translate(-50%, -50%) scale(0)';
        fill.style.opacity = '1';
      }, 460);
    };

    btn.addEventListener('mouseenter', onEnter);
    btn.addEventListener('mouseleave', onLeave);
    return () => {
      btn.removeEventListener('mouseenter', onEnter);
      btn.removeEventListener('mouseleave', onLeave);
    };
  }, [isTertiary]);

  return (
    <button
      ref={btnRef}
      className={`btn btn-lg btn-${variant}`}
      onClick={onClick}
    >
      {isTertiary && <span ref={fillRef} className="btn__ripple" />}
      <span ref={labelRef} className="btn__label">{label}</span>
      {iconRight && <span ref={iconRef} className="btn__icon">{iconRight}</span>}
    </button>
  );
}