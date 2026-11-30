'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

type LandingNavigationDisclosureProps = ComponentProps<'details'> & {
  openOnHover?: boolean;
};

export function LandingNavigationDisclosure({
  onBlur,
  onClick,
  onKeyDown,
  onPointerEnter,
  onPointerLeave,
  openOnHover = false,
  ...props
}: LandingNavigationDisclosureProps) {
  const ref = useRef<HTMLDetailsElement>(null);
  const openedByHover = useRef(false);
  const dismissTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearDismissTimeout() {
    if (dismissTimeoutRef.current !== null) {
      clearTimeout(dismissTimeoutRef.current);
      dismissTimeoutRef.current = null;
    }
  }

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      const details = ref.current;
      if (details?.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    }

    document.addEventListener('pointerdown', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      clearDismissTimeout();
    };
  }, []);

  return (
    <details
      {...props}
      ref={ref}
      onKeyDown={(event) => {
        onKeyDown?.(event);

        if (event.key === 'Escape' && event.currentTarget.open) {
          event.preventDefault();
          event.stopPropagation();
          event.currentTarget.open = false;
          event.currentTarget.querySelector('summary')?.focus();
        }
      }}
      onBlur={(event) => {
        onBlur?.(event);

        if (!event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onClick={(event) => {
        onClick?.(event);

        if (
          openedByHover.current &&
          event.currentTarget.open &&
          event.detail > 0 &&
          event.target instanceof Element &&
          event.target.closest('summary') ===
            event.currentTarget.firstElementChild
        ) {
          // The first click keeps a hover preview open. A second click closes it.
          event.preventDefault();
        }
        openedByHover.current = false;
        if (event.target instanceof Element && event.target.closest('a')) {
          event.currentTarget.open = false;
        }
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);

        if (openOnHover && event.pointerType === 'mouse') {
          clearDismissTimeout();
          if (!event.currentTarget.open) openedByHover.current = true;
          event.currentTarget.open = true;
        }
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);

        if (
          openOnHover &&
          event.pointerType === 'mouse' &&
          !event.currentTarget.contains(document.activeElement)
        ) {
          const details = event.currentTarget;
          clearDismissTimeout();
          dismissTimeoutRef.current = setTimeout(() => {
            if (!details.contains(document.activeElement)) details.open = false;
            dismissTimeoutRef.current = null;
          }, 500);
        }
      }}
    />
  );
}
