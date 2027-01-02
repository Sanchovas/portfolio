import { useLayoutEffect, useRef, useState } from 'react';

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [pending, setPending] = useState(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        typeof IntersectionObserver !== 'function' ||
        node.getBoundingClientRect().top < window.innerHeight) {
      return undefined;
    }

    // Keep prerendered content already in view visible during hydration.
    setPending(true);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPending(false);
            observer.unobserve(entry.target);
          }
        });
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${pending ? 'is-pending' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
