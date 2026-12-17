import { useEffect, useRef, useState } from 'react';
import { PRINTER_MODELS } from '../data/salesContent';
import { formatPrinterCounter, getNextPrinterIndex } from '../utils/salesHelpers';

type AnimPhase = 'idle' | 'printing' | 'popped' | 'fading';

export function PrinterScene() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cenaRef = useRef<HTMLDivElement | null>(null);
  const [modelIndex, setModelIndex] = useState(0);
  const [phase, setPhase] = useState<AnimPhase>('popped');
  const [captionName, setCaptionName] = useState(PRINTER_MODELS[0].name);

  const currentModel = PRINTER_MODELS[modelIndex];
  const counter = formatPrinterCounter(modelIndex, PRINTER_MODELS.length);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setPhase('popped');
      setCaptionName(PRINTER_MODELS[0].name);
      return;
    }

    let timers: number[] = [];
    let rafId: number | null = null;
    let active = false;
    let currentIdx = 0;

    const clearScheduled = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const runCycle = () => {
      clearScheduled();
      const idx = currentIdx % PRINTER_MODELS.length;
      const item = PRINTER_MODELS[idx];
      setModelIndex(idx);
      setPhase('idle');

      // Wait one frame after clearing animation classes so CSS keyframes restart cleanly
      rafId = window.requestAnimationFrame(() => {
        rafId = window.requestAnimationFrame(() => {
          if (!active) return;
          setPhase('printing');

          timers.push(
            window.setTimeout(() => {
              if (!active) return;
              setPhase('popped');
              setCaptionName(item.name);
            }, 1150),
          );

          timers.push(
            window.setTimeout(() => {
              if (!active) return;
              setPhase('fading');
            }, 3700),
          );

          timers.push(
            window.setTimeout(() => {
              currentIdx = getNextPrinterIndex(currentIdx, PRINTER_MODELS.length);
              if (active) runCycle();
            }, 4200),
          );
        });
      });
    };

    const start = () => {
      if (!active) {
        active = true;
        runCycle();
      }
    };

    const stop = () => {
      active = false;
      clearScheduled();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !document.hidden) {
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.15 },
    );

    if (wrapRef.current) {
      observer.observe(wrapRef.current);
    }

    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const el = cenaRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const phaseClasses =
    phase === 'printing'
      ? 'imprimindo'
      : phase === 'popped'
        ? 'imprimindo pulou'
        : phase === 'fading'
          ? 'imprimindo pulou sumindo'
          : '';

  return (
    <div
      ref={wrapRef}
      className="cena-wrap"
      role="img"
      aria-label="Una impresora imprime el molde y la escultura de papel salta de la hoja armada"
    >
      <div
        ref={cenaRef}
        className={`cena ${phaseClasses}`}
        aria-hidden="true"
        style={{ ['--tam' as string]: currentModel.sizePercent }}
      >
        <div className="mesa" />

        <div className="impressora">
          <div className="impressora__bandeja">
            <span />
          </div>
          <div className="impressora__corpo">
            <div className="impressora__visor">
              <span className="led" />
              <span>
                imprimiendo <b className="visor__n">{counter.current}</b>/
                <span className="visor__total">{counter.total}</span>
              </span>
            </div>
            <div className="impressora__botoes">
              <i />
              <i />
            </div>
            <div className="impressora__fenda" />
          </div>
        </div>

        <div className="saida">
          <div className="saida__folha">
            <img
              className="saida__molde"
              src={currentModel.src}
              alt=""
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <span className="saida__sombra" />
        <img
          className="saida__boneco"
          src={currentModel.src}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
        />

        <p className="legenda">
          <span className="legenda__nome">{captionName}</span> acaba de salir de la impresora
        </p>
      </div>
    </div>
  );
}
