import { useEffect, useMemo, useState } from 'react';
import { ADVENT_GIFTS } from './adventGifts';

const STORAGE_OPENED = 'advent_opened_v1';
const STORAGE_TEST = 'advent_test_mode';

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

function GiftContent({ gift }) {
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
  const [notice, setNotice] = useState('');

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
    setSelectedDay(day);
    setNotice('');
  };

  const closeModal = () => setSelectedDay(null);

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

      <header className="relative w-full flex items-center justify-center bg-white/90 backdrop-blur-sm py-3 mb-6 shadow-sm border-b border-amber-100 z-10">
        {onExit && (
          <button
            onClick={onExit}
            className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-white border border-amber-200 text-amber-700 font-semibold text-sm shadow-sm hover:bg-amber-50 transition-all z-20"
          >
            ← MENÚ
          </button>
        )}
        <h1 className="text-2xl md:text-3xl font-bento-display font-bold text-amber-700 tracking-wide">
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

        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 bg-white/90 border border-amber-100 rounded-2xl px-4 py-3 shadow-sm">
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
          >
            {testMode ? 'Modo prueba: ON' : 'Modo prueba: OFF'}
          </button>
        </div>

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

        <p className="text-xs text-slate-500 text-center">
          Consejo: coloca tus archivos en <code className="bg-white/80 px-1 rounded">public/gifts/</code> y actualiza{' '}
          <code className="bg-white/80 px-1 rounded">src/adventGifts.js</code>.
        </p>
      </div>

      {selectedGift && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedGift.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-auto bg-white rounded-3xl shadow-2xl border border-amber-100 animate-modal-pop">
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-amber-100 px-5 py-4 flex items-start justify-between gap-4 rounded-t-3xl">
              <div>
                <p className="text-sm font-semibold text-amber-600 uppercase tracking-wide">
                  Día {selectedGift.day} de diciembre
                </p>
                <h3 className="text-2xl font-bento-display font-bold text-slate-900">
                  {selectedGift.title}
                </h3>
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
              <GiftContent gift={selectedGift} />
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
        </div>
      )}
    </div>
  );
}
