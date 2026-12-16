import { useEffect, useMemo, useState } from 'react';
import { ADVENT_GIFTS } from './adventGifts';

const STORAGE_OPENED = 'advent_opened_v1';
const STORAGE_TEST = 'advent_test_mode';
const LETTER_TRANSITION_MS = 500;

function loadOpened() {
  try {
    const raw = localStorage.getItem(STORAGE_OPENED);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveOpened(opened) {
  localStorage.setItem(STORAGE_OPENED, JSON.stringify(opened));
}

function loadTestMode() {
  return localStorage.getItem(STORAGE_TEST) === '1';
}

function isUnlocked(day, now, testMode) {
  if (testMode) return true;
  const month = now.getMonth(); // 0 = enero, 11 = diciembre
  const date = now.getDate();
  return month === 11 && date >= day;
}

function formatOpenedAt(iso) {
  try {
    return new Date(iso).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
    });
  } catch {
    return '';
  }
}

function GiftMediaFallback({ label }) {
  return (
    <div className="w-full rounded-xl border border-dashed border-amber-300 bg-amber-50 px-4 py-8 text-center text-amber-800">
      <p className="text-2xl mb-2">🎁</p>
      <p className="font-semibold">{label}</p>
      <p className="text-sm text-amber-700 mt-1">
        Añade el archivo en <code className="bg-amber-100 px-1 rounded">public/gifts/</code> para verlo aquí.
      </p>
    </div>
  );
}

function LetterReadingPage({ gift }) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-8 pt-2 pb-10 md:pt-4 md:pb-16">
      <article className="w-full rounded-2xl border border-amber-100 bg-[#fffdf7] shadow-xl">
        <div className="px-6 py-8 sm:px-10 sm:py-10 md:px-14 md:py-12">
          <div className="flex items-center justify-between mb-8">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-amber-500">
              Nochebuena
            </p>
            <span className="text-xl">{gift.seal || '💌'}</span>
          </div>
          <p className="text-slate-800 text-lg md:text-sm leading-[1.8] whitespace-pre-line font-[Georgia,serif]">
            {gift.body || 'Escribe aquí tu carta...'}
          </p>
          {gift.signature && (
            <p className="mt-10 text-right text-rose-500 font-semibold font-[Georgia,serif] italic">
              {gift.signature}
            </p>
          )}
        </div>
      </article>
    </div>
  );
}

function LetterGift({ gift, onRevealed }) {
  const [phase, setPhase] = useState('sealed'); // sealed | opening | revealed

  const handleOpen = () => {
    if (phase !== 'sealed') return;
    setPhase('opening');
    window.setTimeout(() => {
      setPhase('revealed');
      onRevealed();
    }, 900);
  };

  const isOpening = phase === 'opening' || phase === 'revealed';
  const isRevealed = phase === 'revealed';

  return (
    <div className="w-full flex flex-col items-center py-2">
      <div className="w-full max-w-md mx-auto">
        <div className="relative mx-auto" style={{ height: 360 }}>
          {/* Letter paper */}
          <div
            className={`absolute left-1/2 ${isOpening ? 'z-40' : 'z-20'} w-[86%] rounded-xl border border-amber-100 bg-[#fffdf7] shadow-xl transition-all duration-700 ease-out`}
            style={{
              top: isRevealed ? 0 : isOpening ? 40 : 145,
              transform: `translateX(-50%) ${isRevealed ? 'scale(1)' : isOpening ? 'scale(0.98)' : 'scale(0.96)'}`,
              opacity: isOpening ? 1 : 0,
            }}
          >
            <div className="px-6 py-6 md:px-7 md:py-7 min-h-[220px]">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-500">Nochebuena</p>
                <span className="text-lg">{gift.seal || '💌'}</span>
              </div>
              <p className="text-slate-800 text-base md:text-sm leading-relaxed whitespace-pre-line font-[Georgia,serif]">
                {gift.body || 'Escribe aquí tu carta...'}
              </p>
              {gift.signature && (
                <p className="mt-6 text-right text-rose-500 font-semibold font-[Georgia,serif] italic">
                  {gift.signature}
                </p>
              )}
            </div>
          </div>

          {/* Envelope */}
          <div className="absolute inset-x-0 bottom-0 z-30 mx-auto h-[220px]" style={{ perspective: 1200 }}>
            {/* Back */}
            <div className="absolute inset-0 rounded-b-2xl rounded-t-md bg-[#f3d7a6] border border-[#e7c98f] shadow-lg" />

            {/* Inner shadow */}
            <div className="absolute inset-x-3 top-3 h-24 rounded-md bg-[#e8c98a]" />

            {/* Front pocket */}
            <div
              className="absolute inset-0 rounded-b-2xl rounded-t-md"
              style={{
                background: 'linear-gradient(180deg, #f8e3b8 0%, #efcf92 100%)',
                clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)',
                border: '1px solid #e7c98f',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 45%)',
                clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* Flap */}
            <div
              className="absolute left-0 right-0 top-0 h-[120px] transition-transform duration-700 ease-in-out"
              style={{
                transformOrigin: 'top center',
                transform: isOpening ? 'rotateX(180deg)' : 'rotateX(0deg)',
                transformStyle: 'preserve-3d',
                zIndex: isOpening ? 10 : 40,
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, #f6ddb0 0%, #efcc8a 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  borderTopLeftRadius: 6,
                  borderTopRightRadius: 6,
                  backfaceVisibility: 'hidden',
                  filter: 'drop-shadow(0 2px 2px rgba(120,80,20,0.15))',
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, #ecd39f 0%, #e4c485 100%)',
                  clipPath: 'polygon(0 100%, 100% 100%, 50% 0)',
                  transform: 'rotateX(180deg)',
                  backfaceVisibility: 'hidden',
                }}
              />
            </div>

            {/* Seal / button */}
            <button
              type="button"
              onClick={handleOpen}
              disabled={isOpening}
              className="absolute left-1/2 top-[72px] z-50 transition-all duration-500"
              style={{
                opacity: isOpening ? 0 : 1,
                transform: `translateX(-50%) ${isOpening ? 'scale(0.5) translateY(-10px)' : 'scale(1)'}`,
                pointerEvents: isOpening ? 'none' : 'auto',
              }}
              aria-label="Abrir carta"
            >
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-red-500 text-2xl shadow-lg ring-4 ring-[#f6ddb0] hover:scale-105 active:scale-95 transition-transform animate-seal-pulse">
                {gift.seal || '❤️'}
              </span>
            </button>

            {/* Hint */}
            <div
              className="absolute inset-x-0 bottom-4 z-50 text-center transition-opacity duration-500"
              style={{ opacity: isRevealed ? 0 : 1 }}
            >
              <p className="text-sm font-semibold text-amber-800/80">
                {isOpening ? 'Abriendo...' : 'Toca el sello para abrir la carta'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function CarouselGift({ gift }) {
  const items = Array.isArray(gift.items) ? gift.items : [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [gift.day]);

  if (items.length === 0) {
    return <GiftMediaFallback label="Añade items al carrusel en adventGifts.js" />;
  }

  const safeIndex = Math.min(index, items.length - 1);
  const item = items[safeIndex];
  const goPrev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const goNext = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        <div className="min-h-[260px] md:min-h-[360px] flex items-center justify-center">
          {item.type === 'video' ? (
            item.src ? (
              <video
                key={`${gift.day}-${safeIndex}-${item.src}`}
                controls
                preload="metadata"
                className="w-full max-h-[60vh] bg-black"
                src={item.src}
              >
                Tu navegador no soporta vídeo.
              </video>
            ) : (
              <div className="w-full p-4">
                <GiftMediaFallback label="Vídeo no disponible todavía" />
              </div>
            )
          ) : item.type === 'audio' ? (
            item.src ? (
              <div key={`${gift.day}-${safeIndex}-${item.src}`} className="w-full p-4 md:p-6">
                <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-rose-50 px-4 py-6 md:px-6 shadow-sm">
                  <div className="flex items-center">
                  <audio controls preload="metadata" className="w-full" src={item.src}>
                    Tu navegador no soporta audio.
                  </audio>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full p-4">
                <GiftMediaFallback label="Audio no disponible todavía" />
              </div>
            )
          ) : item.src ? (
            <img
              key={`${gift.day}-${safeIndex}-${item.src}`}
              src={item.src}
              alt={item.caption || `${gift.title} ${safeIndex + 1}`}
              className="w-full max-h-[60vh] object-contain bg-slate-100"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling;
                if (fallback) fallback.style.display = 'block';
              }}
            />
          ) : (
            <div className="w-full p-4">
              <GiftMediaFallback label="Imagen no disponible todavía" />
            </div>
          )}
          {item.type !== 'video' && item.type !== 'audio' && item.src && (
            <div style={{ display: 'none' }} className="w-full p-4">
              <GiftMediaFallback label="Imagen no disponible todavía" />
            </div>
          )}
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md border border-slate-200 font-bold"
              aria-label="Anterior"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md border border-slate-200 font-bold"
              aria-label="Siguiente"
            >
              ›
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/55 text-white text-xs font-semibold">
              {safeIndex + 1} / {items.length}
            </div>
          </>
        )}
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === safeIndex ? 'bg-amber-500 scale-110' : 'bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Ir al elemento ${i + 1}`}
            />
          ))}
        </div>
      )}

      <div className="text-center min-h-[1.5rem]">
        {item.caption ? (
          <p className="text-slate-600">{item.caption}</p>
        ) : (
          <p className="text-slate-400 text-sm">{item.type === 'video' ? 'Vídeo' : item.type === 'audio' ? 'Audio' : 'Foto'} {safeIndex + 1}</p>
        )}
      </div>
    </div>
  );
}

function CouponGift({ gift }) {
  const totalUses = Math.max(1, Number(gift.uses) || 1);
  const storageKey = `advent_coupon_v1_${gift.day}`;
  const [redeemed, setRedeemed] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      const n = raw ? Number(raw) : 0;
      return Math.min(totalUses, Math.max(0, Number.isFinite(n) ? n : 0));
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, String(redeemed));
  }, [storageKey, redeemed]);

  const remaining = totalUses - redeemed;

  const redeemOne = () => {
    setRedeemed((n) => Math.min(totalUses, n + 1));
  };

  const undoOne = () => {
    setRedeemed((n) => Math.max(0, n - 1));
  };

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-white to-rose-50 p-6 md:p-7 shadow-sm">
        <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-rose-100/70" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-amber-100/70" />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-600">Vale especial</p>
              <h4 className="mt-2 text-2xl md:text-3xl font-bento-display font-bold text-slate-900">
                {gift.body || 'Vale por lo que tú quieras'}
              </h4>
            </div>
            <div className="shrink-0 w-14 h-14 rounded-2xl bg-white/80 border border-amber-200 flex items-center justify-center text-3xl shadow-sm">
              🎟️
            </div>
          </div>

          {gift.note && (
            <p className="mt-4 text-slate-700 leading-relaxed">{gift.note}</p>
          )}

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/90 border border-amber-200 px-4 py-2 text-sm font-semibold text-amber-800">
            <span>{remaining > 0 ? '✨' : '💞'}</span>
            <span>
              {remaining} de {totalUses} {totalUses === 1 ? 'uso disponible' : 'usos disponibles'}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5">
        <p className="text-sm font-semibold text-slate-700 mb-3">Marca un uso cuando lo canjees:</p>
        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          {Array.from({ length: totalUses }, (_, i) => {
            const used = i < redeemed;
            return (
              <div
                key={i}
                className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center text-center transition-all ${
                  used
                    ? 'bg-rose-50 border-rose-200 text-rose-500'
                    : 'bg-amber-50 border-amber-200 text-amber-700'
                }`}
              >
                <span className="text-xl md:text-2xl">{used ? '💖' : '🎁'}</span>
                <span className="text-[10px] md:text-xs font-semibold mt-1">{used ? 'Usado' : `${i + 1}`}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={redeemOne}
            disabled={remaining === 0}
            className="px-4 py-2.5 rounded-xl text-white font-semibold shadow-sm transition-all hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed"
            style={{ backgroundImage: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)' }}
          >
            Canjear 1 uso
          </button>
          <button
            type="button"
            onClick={undoOne}
            disabled={redeemed === 0}
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Deshacer
          </button>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          El canje se guarda en este dispositivo.
        </p>
      </div>
    </div>
  );
}

function KissTimerGift({ gift, testMode }) {
  const options = [
    { seconds: 5, label: '5 s', distance: 'A unos pasos: nada de estar ya al lado.' },
    { seconds: 10, label: '10 s', distance: 'Al otro lado de la habitación: toca correr de verdad.' },
    { seconds: 15, label: '15 s', distance: 'Desde fuera de la habitación (a la vista): Modo Forest Gump.' },
  ];
  const storageKey = `advent_kiss_timer_v2_${gift.day}`;

  const loadState = () => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return { results: {}, running: null };
      const parsed = JSON.parse(raw);
      return {
        results: parsed && typeof parsed.results === 'object' ? parsed.results : {},
        running: parsed && parsed.running ? parsed.running : null,
      };
    } catch {
      return { results: {}, running: null };
    }
  };

  const [state, setState] = useState(() => loadState());
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state, storageKey]);

  useEffect(() => {
    if (!state.running) return;
    const tick = () => {
      const elapsed = (Date.now() - state.running.startedAt) / 1000;
      const remaining = Math.max(0, state.running.seconds - elapsed);
      setTimeLeft(Math.ceil(remaining));
      if (remaining <= 0) {
        setState((prev) => ({
          results: { ...(prev.results || {}), [String(prev.running.seconds)]: 'lost' },
          running: null,
        }));
      }
    };
    tick();
    const id = window.setInterval(tick, 200);
    return () => window.clearInterval(id);
  }, [state.running]);

  const isLocked = (seconds) => Boolean(state.results?.[String(seconds)]) || state.running?.seconds === seconds;
  const resultFor = (seconds) => state.results?.[String(seconds)] || null;
  const runningSeconds = state.running?.seconds ?? null;

  const confirmStart = () => {
    if (!selected || isLocked(selected) || state.running) return;
    setState((prev) => ({
      ...prev,
      running: { seconds: selected, startedAt: Date.now() },
    }));
    setTimeLeft(selected);
  };

  const registerKiss = () => {
    if (!state.running) return;
    const seconds = state.running.seconds;
    setState((prev) => ({
      results: { ...(prev.results || {}), [String(seconds)]: 'won' },
      running: null,
    }));
  };

  const resetAll = () => {
    setState({ results: {}, running: null });
    setSelected(null);
    setTimeLeft(0);
  };

  const selectedOption = options.find((o) => o.seconds === selected);

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50 via-white to-amber-50 p-6">
        <p className="text-xs font-bold tracking-[0.22em] uppercase text-rose-500">Reto del beso</p>
        <h4 className="mt-2 text-2xl font-bento-display font-bold text-slate-900">
          {gift.body || '¿Llegas a tiempo para darme un beso?'}
        </h4>
        <div className="mt-4 grid gap-2 text-sm text-slate-700">
          {options.map((o) => (
            <div key={o.seconds} className="flex gap-2">
              <span className="font-semibold text-rose-500 w-10 shrink-0">{o.label}</span>
              <span>{o.distance}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-600">
          Condición: la distancia tiene que ser real y lógica para el tiempo elegido. Si no llego a darte un beso antes de que acabe, te debo una sesión de mimos. Cada tiempo se canjea por separado.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <p className="text-sm font-semibold text-slate-700">1) Elige un tiempo (solo se bloquea el que uses)</p>
        <div className="grid grid-cols-3 gap-3">
          {options.map((o) => {
            const active = selected === o.seconds;
            const result = resultFor(o.seconds);
            const locked = Boolean(result) || runningSeconds === o.seconds;
            const running = runningSeconds === o.seconds;
            return (
              <button
                key={o.seconds}
                type="button"
                disabled={locked || Boolean(state.running)}
                onClick={() => setSelected(o.seconds)}
                className={`rounded-2xl border-2 px-3 py-4 text-center transition-all ${
                  result === 'won'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    : result === 'lost'
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : running
                    ? 'border-rose-400 bg-rose-50 text-rose-700'
                    : active
                    ? 'border-rose-400 bg-rose-50 text-rose-700 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                } ${(locked || state.running) && !running ? 'opacity-80 cursor-not-allowed' : ''}`}
              >
                <div className="text-2xl font-bento-display font-bold">{o.seconds}</div>
                <div className="text-xs font-semibold uppercase tracking-wide">segundos</div>
                <div className="mt-1 text-[11px] font-semibold">
                  {result === 'won' ? '💋 logrado' : result === 'lost' ? '⏰ fallado' : running ? 'en curso' : locked ? 'bloqueado' : 'disponible'}
                </div>
              </button>
            );
          })}
        </div>

        {selectedOption && !state.running && !resultFor(selectedOption.seconds) && (
          <p className="text-sm text-slate-600 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
            <span className="font-semibold">Condición ({selectedOption.label}):</span> {selectedOption.distance}
          </p>
        )}

        {!state.running && (
          <button
            type="button"
            onClick={confirmStart}
            disabled={!selected || isLocked(selected) || Boolean(state.running)}
            className="w-full px-4 py-3 rounded-xl text-white font-semibold shadow-sm transition-all hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed"
            style={{ backgroundImage: 'linear-gradient(135deg, #fb7185 0%, #f59e0b 100%)' }}
          >
            Confirmar y empezar cuenta atrás
          </button>
        )}

        {state.running && (
          <div className="text-center space-y-4 pt-2">
            <div className="mx-auto w-36 h-36 rounded-full border-8 border-rose-200 bg-rose-50 flex items-center justify-center">
              <div>
                <div className="text-5xl font-bento-display font-bold text-rose-500">{timeLeft}</div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mt-1">segundos</div>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Reto de <span className="font-semibold">{state.running.seconds}s</span> en marcha.
            </p>
            <button
              type="button"
              onClick={registerKiss}
              className="w-full px-4 py-3 rounded-xl text-white font-semibold shadow-sm transition-all hover:opacity-95 active:scale-[0.99]"
              style={{ backgroundImage: 'linear-gradient(135deg, #f43f5e 0%, #fb7185 100%)' }}
            >
              💋 ¡Beso dado!
            </button>
          </div>
        )}

        {!state.running && Object.keys(state.results || {}).length > 0 && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 space-y-2">
            {Object.entries(state.results).map(([sec, res]) => (
              <p key={sec} className={`text-sm ${res === 'won' ? 'text-emerald-700' : 'text-amber-800'}`}>
                <span className="font-semibold">{sec}s:</span>{' '}
                {res === 'won' ? '¡Conseguido! 😘' : 'Tiempo agotado... me debes una sesión de mimos 🫶'}
              </p>
            ))}
          </div>
        )}

        {testMode && (
          <button
            type="button"
            onClick={resetAll}
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-dashed border-slate-300 text-slate-600 font-semibold hover:bg-slate-50"
          >
            Reiniciar pruebas (modo prueba)
          </button>
        )}

        <p className="text-xs text-slate-500">
          Cada tiempo se bloquea solo cuando lo usas. Los demás siguen disponibles.
        </p>
      </div>
    </div>
  );
}

function GiftContent({ gift, onLetterRevealed, testMode }) {
  if (!gift) return null;

  switch (gift.type) {
    case 'text':
      return (
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
          <p className="text-lg md:text-xl text-slate-800 leading-relaxed whitespace-pre-line">
            {gift.body}
          </p>
        </div>
      );

    case 'image':
      return (
        <div className="space-y-3">
          {gift.src ? (
            <img
              src={gift.src}
              alt={gift.title}
              className="w-full max-h-[60vh] object-contain rounded-2xl bg-slate-100 border border-slate-200"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling;
                if (fallback) fallback.style.display = 'block';
              }}
            />
          ) : null}
          <div style={{ display: gift.src ? 'none' : 'block' }}>
            <GiftMediaFallback label="Imagen no disponible todavía" />
          </div>
          {gift.caption && <p className="text-slate-600 text-center">{gift.caption}</p>}
        </div>
      );

    case 'video':
      return (
        <div className="space-y-3">
          {gift.src ? (
            <video
              controls
              preload="metadata"
              className="w-full max-h-[60vh] rounded-2xl bg-black border border-slate-200"
              src={gift.src}
            >
              Tu navegador no soporta vídeo.
            </video>
          ) : (
            <GiftMediaFallback label="Vídeo no disponible todavía" />
          )}
          {gift.caption && <p className="text-slate-600 text-center">{gift.caption}</p>}
        </div>
      );

    case 'audio':
      return (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 text-center">
            <p className="text-4xl mb-4">🎵</p>
            {gift.src ? (
              <audio controls preload="metadata" className="w-full" src={gift.src}>
                Tu navegador no soporta audio.
              </audio>
            ) : (
              <GiftMediaFallback label="Audio no disponible todavía" />
            )}
          </div>
          {gift.caption && <p className="text-slate-600 text-center">{gift.caption}</p>}
        </div>
      );

    case 'link':
      return (
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 space-y-4 text-center">
          {gift.body && (
            <p className="text-lg text-slate-800 leading-relaxed whitespace-pre-line">{gift.body}</p>
          )}
          {gift.url ? (
            <a
              href={gift.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold shadow-sm transition-all hover:opacity-95 active:scale-[0.99]"
              style={{ backgroundImage: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)' }}
            >
              {gift.label || 'Abrir enlace'} <span>↗</span>
            </a>
          ) : (
            <p className="text-amber-800">Añade una URL para este regalo.</p>
          )}
        </div>
      );

    case 'letter':
      return <LetterGift gift={gift} onRevealed={onLetterRevealed} />;

    case 'carousel':
      return <CarouselGift gift={gift} />;

    case 'coupon':
      return <CouponGift gift={gift} />;

    case 'kiss-timer':
      return <KissTimerGift gift={gift} testMode={testMode} />;

    default:
      return (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-slate-700">
          <p>Tipo de regalo no soportado: <code>{String(gift.type)}</code></p>
        </div>
      );
  }
}

function DayCard({ day, unlocked, opened, isToday, onClick }) {
  let stateClasses = '';
  let badge = null;

  if (opened) {
    stateClasses = 'bg-amber-100 border-amber-300 text-amber-900';
    badge = <span className="absolute top-2 right-2 text-sm">✨</span>;
  } else if (unlocked) {
    stateClasses = 'bg-white border-amber-300 text-slate-900 hover:-translate-y-1 hover:shadow-lg cursor-pointer';
    badge = <span className="absolute top-2 right-2 text-sm">🎁</span>;
  } else {
    stateClasses = 'bg-slate-100/80 border-slate-200 text-slate-400 cursor-not-allowed';
    badge = <span className="absolute top-2 right-2 text-sm">🔒</span>;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!unlocked}
      className={[
        'relative aspect-square rounded-2xl border-2 shadow-sm transition-all duration-200 flex flex-col items-center justify-center gap-1 p-2',
        stateClasses,
        isToday && unlocked && !opened ? 'ring-2 ring-rose-300 ring-offset-2 ring-offset-[#FFF8EF]' : '',
      ].join(' ')}
      aria-label={`Día ${day}${opened ? ', abierto' : unlocked ? ', disponible' : ', bloqueado'}`}
    >
      {badge}
      <span className={`text-2xl md:text-3xl font-bento-display font-bold ${opened ? 'text-amber-700' : unlocked ? 'text-rose-500' : 'text-slate-400'}`}>
        {day}
      </span>
      <span className={`text-[10px] md:text-xs font-semibold uppercase tracking-wide ${opened ? 'text-amber-700' : unlocked ? 'text-slate-500' : 'text-slate-400'}`}>
        {opened ? 'Abierto' : unlocked ? 'Abrir' : 'Bloqueado'}
      </span>
    </button>
  );
}

export default function AdventCalendar({ onExit }) {
  const [now, setNow] = useState(() => new Date());
  const [opened, setOpened] = useState(() => loadOpened());
  const [testMode, setTestMode] = useState(() => loadTestMode());
  const [selectedDay, setSelectedDay] = useState(null);
  const [letterView, setLetterView] = useState('envelope');
  const [isLetterReaderVisible, setIsLetterReaderVisible] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (letterView !== 'transitioning') return undefined;
    const showReaderTimer = window.setTimeout(() => setIsLetterReaderVisible(true), 50);
    const finishTransitionTimer = window.setTimeout(
      () => setLetterView('reading'),
      LETTER_TRANSITION_MS + 50,
    );
    return () => {
      window.clearTimeout(showReaderTimer);
      window.clearTimeout(finishTransitionTimer);
    };
  }, [letterView]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    saveOpened(opened);
  }, [opened]);

  useEffect(() => {
    localStorage.setItem(STORAGE_TEST, testMode ? '1' : '0');
  }, [testMode]);

  const giftsByDay = useMemo(() => {
    const map = new Map();
    for (const gift of ADVENT_GIFTS) map.set(gift.day, gift);
    return map;
  }, []);

  const selectedGift = selectedDay ? giftsByDay.get(selectedDay) : null;
  const isLetterTransitioning = selectedGift?.type === 'letter' && letterView === 'transitioning';
  const isLetterReading = selectedGift?.type === 'letter' && letterView === 'reading';
  const isLetterChanging = isLetterTransitioning || isLetterReading;
  const isDecember = now.getMonth() === 11;
  const today = now.getDate();

  const openDay = (day) => {
    const unlocked = isUnlocked(day, now, testMode);
    if (!unlocked) {
      setNotice(`El día ${day} se desbloquea el ${day} de diciembre.`);
      window.setTimeout(() => setNotice(''), 2500);
      return;
    }
    setOpened((prev) => {
      if (prev[day]) return prev;
      return { ...prev, [day]: new Date().toISOString() };
    });
    setLetterView('envelope');
    setIsLetterReaderVisible(false);
    setSelectedDay(day);
    setNotice('');
  };

  const closeModal = () => {
    setSelectedDay(null);
    setLetterView('envelope');
    setIsLetterReaderVisible(false);
  };

  const openedCount = Object.keys(opened).filter((k) => giftsByDay.has(Number(k))).length;

  return (
    <div className="relative font-bento-sans min-h-screen text-slate-900 flex flex-col items-center overflow-hidden pb-10 bg-[#FFF8EF]">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 10% 10%, rgba(253,164,175,0.35), transparent 35%), radial-gradient(circle at 90% 20%, rgba(253,230,138,0.45), transparent 30%), radial-gradient(circle at 50% 100%, rgba(252,165,165,0.25), transparent 40%)',
        }}
      />

      <header className="relative w-full flex items-center justify-center gap-3 px-3 bg-white/90 backdrop-blur-sm py-3 mb-6 shadow-sm border-b border-amber-100 z-10 md:px-0">
        {onExit && (
          <button
            onClick={onExit}
            className="shrink-0 rounded-full bg-white border border-amber-200 px-3 py-1.5 text-sm font-semibold text-amber-700 shadow-sm hover:bg-amber-50 transition-all md:absolute md:left-4 md:top-1/2 md:-translate-y-1/2 md:z-20"
          >
            ← MENÚ
          </button>
        )}
        <h1 className="min-w-0 flex-1 text-center text-base font-bento-display font-bold text-amber-700 tracking-wide sm:text-2xl md:flex-none md:text-3xl">
          CALENDARIO DE ADVIENTO
        </h1>
      </header>

      <div className="relative z-10 w-full max-w-5xl px-4 flex flex-col items-center gap-6 flex-1">
        <div className="text-center space-y-2">
          <p className="text-4xl">🎄</p>
          <h2 className="text-3xl md:text-4xl font-bento-display font-bold text-slate-900">
            24 sorpresas para ti
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Una casilla por cada día de diciembre. Si te saltas un día, podrás abrirla después.
          </p>
        </div>

        {/* <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 bg-white/90 border border-amber-100 rounded-2xl px-4 py-3 shadow-sm">
          <div className="text-sm text-slate-700">
            <span className="font-semibold text-amber-700">{openedCount}/24</span> regalos abiertos
            {!isDecember && !testMode && (
              <span className="ml-2 text-slate-500">(disponible en diciembre)</span>
            )}
            {isDecember && !testMode && (
              <span className="ml-2 text-slate-500">· Hoy es día {today}</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setTestMode((v) => !v)}
            className={`px-3 py-1.5 rounded-full text-sm font-semibold border transition-all ${
              testMode
                ? 'bg-amber-500 text-white border-amber-500'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
            title="Permite abrir todas las casillas para probar"
            disabled={true}
          >
            {testMode ? 'Modo prueba: ON' : 'Modo prueba: OFF'}
          </button>
        </div> */}

        {notice && (
          <div className="w-full bg-rose-50 border border-rose-200 text-rose-700 rounded-xl px-4 py-3 text-sm text-center">
            {notice}
          </div>
        )}

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4 w-full">
          {Array.from({ length: 24 }, (_, i) => i + 1).map((day) => {
            const unlocked = isUnlocked(day, now, testMode);
            const isOpen = Boolean(opened[day]);
            const isToday = isDecember && today === day;
            return (
              <DayCard
                key={day}
                day={day}
                unlocked={unlocked}
                opened={isOpen}
                isToday={isToday}
                onClick={() => openDay(day)}
              />
            );
          })}
        </div>
      </div>

      {selectedGift && (
        <div
          className={
            isLetterReading
              ? 'fixed inset-0 z-50 overflow-y-auto bg-[#FFF8EF] transition-colors duration-500 ease-in-out'
              : isLetterTransitioning
                ? 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#FFF8EF] transition-colors duration-500 ease-in-out'
                : 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-colors duration-500 ease-in-out'
          }
          role="dialog"
          aria-modal="true"
          aria-label={isLetterReading ? `Carta de ${selectedGift.title}` : selectedGift.title}
          onClick={(e) => {
            if (!isLetterChanging && e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className={
              isLetterReading
                ? 'hidden'
                : isLetterTransitioning
                  ? 'w-full max-w-2xl max-h-[90vh] overflow-auto bg-white rounded-3xl shadow-2xl border border-amber-100 transition-all duration-500 ease-in-out opacity-0 scale-95 pointer-events-none'
                  : 'w-full max-w-2xl max-h-[90vh] overflow-auto bg-white rounded-3xl shadow-2xl border border-amber-100 animate-modal-pop'
            }
            aria-hidden={isLetterChanging}
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-amber-100 px-5 py-4 flex items-start justify-between gap-4 rounded-t-3xl">
              <div>
                <p className="text-xl font-semibold text-amber-600 uppercase tracking-wide">
                  {selectedGift.title || ` ${selectedGift.day} de diciembre`}
                </p>
                {opened[selectedGift.day] && (
                  <p className="text-xs text-slate-500 mt-1">
                    Abierto el {formatOpenedAt(opened[selectedGift.day])}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="shrink-0 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold transition-colors"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <div className="p-5 md:p-6">
              <GiftContent
                gift={selectedGift}
                onLetterRevealed={() => setLetterView('transitioning')}
                testMode={testMode}
              />
            </div>

            <div className="px-5 pb-5 md:px-6 md:pb-6 flex justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="px-5 py-2.5 rounded-xl text-white font-semibold shadow-sm transition-all hover:opacity-95"
                style={{ backgroundImage: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)' }}
              >
                Cerrar
              </button>
            </div>
          </div>

          {isLetterChanging && (
            <div
              className={`fixed inset-0 z-[60] overflow-y-auto bg-[#FFF8EF] transition-all duration-500 ease-in-out ${
                isLetterReaderVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
              }`}
              aria-hidden={!isLetterReaderVisible}
            >
              <div className="min-h-screen flex flex-col">
                <div className="sticky top-0 z-10 flex justify-end px-4 py-4 pointer-events-none">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-600 font-bold shadow-sm transition-colors"
                    aria-label="Cerrar carta"
                    tabIndex={isLetterReaderVisible ? 0 : -1}
                  >
                    ✕
                  </button>
                </div>
                <LetterReadingPage gift={selectedGift} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
