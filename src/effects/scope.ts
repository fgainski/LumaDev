/**
 * "Scope" de efectos: envuelve listeners, timers, requestAnimationFrame e IntersectionObservers
 * para que se limpien solos cuando el componente se desmonta (signal abortado).
 */
export type Scope = ReturnType<typeof createScope>;

export function createScope(signal: AbortSignal) {
  const onAbort = (fn: () => void) => signal.addEventListener("abort", fn, { once: true });

  const on = (
    target: EventTarget,
    type: string,
    fn: EventListenerOrEventListenerObject,
    opts: AddEventListenerOptions = {},
  ) => target.addEventListener(type, fn, { ...opts, signal });

  const raf = (cb: FrameRequestCallback) => (signal.aborted ? 0 : requestAnimationFrame(cb));

  const IO = (cb: IntersectionObserverCallback, opts?: IntersectionObserverInit) => {
    const o = new IntersectionObserver(cb, opts);
    onAbort(() => o.disconnect());
    return o;
  };

  const every = (fn: () => void, ms: number) => {
    const id = window.setInterval(fn, ms);
    onAbort(() => clearInterval(id));
    return id;
  };

  const after = (fn: () => void, ms?: number) => {
    const id = window.setTimeout(fn, ms);
    onAbort(() => clearTimeout(id));
    return id;
  };

  return {
    signal,
    on,
    raf,
    IO,
    every,
    after,
    reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
    fine: matchMedia("(pointer: fine)").matches,
  };
}
