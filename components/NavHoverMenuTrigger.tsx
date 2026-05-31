'use client';

import { Children, useEffect, useRef, useState, type ReactElement } from 'react';
import { MenuTrigger } from '@adobe/react-spectrum';

const CLOSE_DELAY_MS = 150;

type NavHoverMenuTriggerProps = {
  children: ReactElement[];
};

/**
 * Desktop nav dropdown: opens on pointer hover (with grace period to reach the portaled menu).
 * Keyboard and touch still use MenuTrigger press behavior via Spectrum.
 */
export function NavHoverMenuTrigger({ children }: NavHoverMenuTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const popoverCleanupRef = useRef<(() => void) | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setIsOpen(false), CLOSE_DELAY_MS);
  };

  const openMenu = () => {
    clearCloseTimer();
    setIsOpen(true);
  };

  useEffect(() => {
    popoverCleanupRef.current?.();
    popoverCleanupRef.current = null;

    if (!isOpen) return;

    const trigger = wrapRef.current?.querySelector('button');
    const triggerId = trigger?.id;
    if (!triggerId) return;

    const menu = document.querySelector(
      `[role="menu"][aria-labelledby="${CSS.escape(triggerId)}"]`
    );
    const popover = menu?.closest<HTMLElement>('[data-testid="popover"]');
    if (!popover) return;

    const keepOpen = () => clearCloseTimer();
    const handleLeave = () => scheduleClose();

    popover.addEventListener('mouseenter', keepOpen);
    popover.addEventListener('mouseleave', handleLeave);
    popoverCleanupRef.current = () => {
      popover.removeEventListener('mouseenter', keepOpen);
      popover.removeEventListener('mouseleave', handleLeave);
    };
  }, [isOpen]);

  useEffect(
    () => () => {
      popoverCleanupRef.current?.();
      clearCloseTimer();
    },
    []
  );

  const [trigger, menu] = Children.toArray(children) as [ReactElement, ReactElement];

  return (
    <div
      ref={wrapRef}
      className="awp-nav-hover-menu"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <MenuTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
        {trigger}
        {menu}
      </MenuTrigger>
    </div>
  );
}
