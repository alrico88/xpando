'use client';

import { useEffect, useRef, useState } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';

interface Props {
  value: string;
}

export default function CopyButton({ value }: Props) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('error');
    }

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setStatus('idle'), 2000);
  }

  return (
    <button
      type="button"
      className="btn btn-sm btn-outline-accent"
      onClick={handleCopy}
      aria-live="polite"
    >
      {status === 'copied' ? (
        <>
          <FiCheck className="icon" /> Copied
        </>
      ) : status === 'error' ? (
        'Copy failed'
      ) : (
        <>
          <FiCopy className="icon" /> Copy
        </>
      )}
    </button>
  );
}
