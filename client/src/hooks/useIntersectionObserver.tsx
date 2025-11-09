import { useState, useEffect, useRef, RefObject } from 'react';

interface IntersectionObserverOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
  triggerOnce?: boolean;
}

export function useIntersectionObserver<T extends Element>({
  root = null,
  rootMargin = '0px',
  threshold = 0.1,
  triggerOnce = false,
}: IntersectionObserverOptions = {}): [RefObject<T>, boolean, IntersectionObserverEntry | null] {
  const ref = useRef<T>(null);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [isIntersecting, setIsIntersecting] = useState<boolean>(false);
  const [observer, setObserver] = useState<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const hasIOSupport = !!window.IntersectionObserver;
    if (!hasIOSupport) {
      setIsIntersecting(true);
      return;
    }

    const handleIntersect = ([entry]: IntersectionObserverEntry[]) => {
      setEntry(entry);
      setIsIntersecting(entry.isIntersecting);

      if (entry.isIntersecting && triggerOnce && observer) {
        observer.unobserve(ref.current as T);
        observer.disconnect();
        setObserver(null);
      }
    };

    const observerOptions = { root, rootMargin, threshold };
    const obs = new IntersectionObserver(handleIntersect, observerOptions);
    
    obs.observe(ref.current);
    setObserver(obs);

    return () => {
      if (obs) {
        obs.disconnect();
      }
    };
  }, [root, rootMargin, threshold, triggerOnce]);

  return [ref, isIntersecting, entry];
}

export default useIntersectionObserver;
