import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  ArrowUpRight,
  MessageCircle,
  Layers,
  AlertCircle,
  RefreshCw,
  Building2,
} from 'lucide-react';

const FALLBACK_WHATSAPP = '923152939539';
const DEFAULT_TIMING = 'Mon – Sat · 04:00 PM – 11:00 PM';
const DEFAULT_TRACKS = [
  'SMC & ICT Foundations',
  'Live Market Breakdowns',
  'Risk & Journal Desk',
];

const configuredApiBase = import.meta.env.VITE_BACKEND_API?.replace(/\/+$/, '');
const apiRoot = configuredApiBase
  ? configuredApiBase.endsWith('/api')
    ? configuredApiBase
    : `${configuredApiBase}/api`
  : '';

const CampusCommand = () => {
  const [branches, setBranches] = useState([]);
  const [activeId, setActiveId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBranches = useCallback(async () => {
    setLoading(true);
    setError('');

    if (!apiRoot) {
      setError('VITE_BACKEND_API is not configured in your .env file.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${apiRoot}/branches`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to load campus branches.');
      }

      const list = Array.isArray(result.data) ? result.data : [];
      setBranches(list);

      if (list.length > 0) {
        const defaultBranch = list.find((item) => item.isMain) || list[0];
        setActiveId(defaultBranch._id || defaultBranch.id || '');
      }
    } catch (err) {
      setError(err.message || 'Unable to reach branches API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBranches();
  }, [fetchBranches]);

  const activeCampus =
    branches.find((c) => (c._id || c.id) === activeId) || branches[0] || null;

  const campusTitle = activeCampus?.title || activeCampus?.name || 'Campus';
  const campusSubtitle =
    activeCampus?.subtitle ||
    (activeCampus?.isMain ? 'Main Headquarters' : 'TAZ Campus');
  const campusAddress = [activeCampus?.address, activeCampus?.city]
    .filter(Boolean)
    .join(', ');
  const campusTiming = activeCampus?.timing || DEFAULT_TIMING;
  const campusTracks =
    Array.isArray(activeCampus?.tracks) && activeCampus.tracks.length > 0
      ? activeCampus.tracks
      : DEFAULT_TRACKS;

  const cleanPhone = (activeCampus?.phone || FALLBACK_WHATSAPP).replace(/[^\d]/g, '');
  const whatsappHref = activeCampus
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        `Hello Trade Alpha Zone, I would like to inquire about ${campusTitle}.`
      )}`
    : '#';

  const mapsHref = activeCampus
    ? activeCampus.directionsUrl ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        campusAddress || campusTitle
      )}`
    : '#';

  return (
    <section className="relative bg-[#080808] py-24 md:py-32 px-6 md:px-16 overflow-hidden border-t border-white/5">
      {/* Ambient Accent */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[620px] h-[280px] bg-[#0066FF]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <span className="text-[#0066FF] text-[10px] uppercase tracking-[0.65em] font-bold block mb-3">
              Interactive Ecosystem
            </span>
            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight uppercase">
              Trade Alpha <span className="italic font-serif text-white/50">Campuses.</span>
            </h2>
          </div>

          {/* Segmented Switcher */}
          {!loading && branches.length > 0 && (
            <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#0b0b0b] border border-white/10">
              {branches.map((campus) => {
                const campusId = campus._id || campus.id;
                const label = (campus.title || campus.name || 'Campus').replace(
                  /\s*Campus$/i,
                  ''
                );
                const isActive = activeCampus && (activeCampus._id || activeCampus.id) === campusId;

                return (
                  <button
                    key={campusId}
                    type="button"
                    onClick={() => setActiveId(campusId)}
                    className={`px-4 py-2.5 rounded-xl text-[10px] uppercase tracking-[0.24em] font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#0066FF] text-white shadow-[0_6px_24px_rgba(0,102,255,0.35)]'
                        : 'text-white/55 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="rounded-3xl bg-[#0b0b0b] border border-white/10 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
            <div className="lg:col-span-7 space-y-4">
              <div className="h-5 w-32 rounded-full bg-white/10" />
              <div className="h-10 w-3/4 rounded-xl bg-white/10" />
              <div className="h-20 w-full rounded-xl bg-white/5" />
            </div>
            <div className="lg:col-span-5 h-56 rounded-2xl bg-[#080808] border border-white/5" />
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-3xl bg-[#0b0b0b] border border-white/10 p-8 sm:p-10 text-center space-y-4 max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/30 flex items-center justify-center mx-auto text-[#0066FF]">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-white text-lg font-light">Unable to Load Campuses</h3>
            <p className="text-white/55 text-xs leading-relaxed">{error}</p>
            <button
              type="button"
              onClick={fetchBranches}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0066FF] hover:bg-[#0052cc] text-white text-[10px] uppercase tracking-[0.24em] font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && !activeCampus && (
          <div className="rounded-3xl bg-[#0b0b0b] border border-white/10 p-10 text-center space-y-3 max-w-xl mx-auto">
            <Building2 className="w-8 h-8 text-white/35 mx-auto" />
            <h3 className="text-white/85 text-base font-light">No campus branches found.</h3>
            <p className="text-white/45 text-xs">
              Branches added in the backend will show up here automatically.
            </p>
          </div>
        )}

        {/* Active Campus Showcase Card */}
        {!loading && !error && activeCampus && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCampus._id || activeCampus.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl bg-[#0b0b0b] border border-white/10 p-7 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Info */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#0066FF]/15 border border-[#0066FF]/35 text-[#0066FF] text-[9px] uppercase tracking-[0.35em] font-bold">
                    {campusSubtitle}
                  </span>
                  {activeCampus.isNew && (
                    <span className="px-3 py-1 rounded-full bg-sky-400/15 border border-sky-400/40 text-sky-300 text-[9px] uppercase tracking-[0.3em] font-bold">
                      New Branch
                    </span>
                  )}
                  <span className="text-white/40 text-[10px] uppercase tracking-[0.3em]">
                    Hamza Kayani · TAZ
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
                  {campusTitle}
                </h3>

                <p className="text-white/65 text-sm leading-relaxed font-light max-w-2xl">
                  {activeCampus.description ||
                    activeCampus.summary ||
                    'Structured market education, live chart analysis, and mentorship under Trade Alpha Zone.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                  <div className="flex items-start gap-3 text-white/75">
                    <MapPin className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                    <span>{campusAddress || 'Karachi, Pakistan'}</span>
                  </div>
                  <div className="flex items-start gap-3 text-white/75">
                    <Clock className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                    <span>{campusTiming}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0066FF] hover:bg-[#0052cc] text-white text-[10px] uppercase tracking-[0.26em] font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Book Desk Visit</span>
                  </a>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white text-[10px] uppercase tracking-[0.26em] font-semibold transition-colors"
                  >
                    <span>Open Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#0066FF]" />
                  </a>
                </div>
              </div>

              {/* Right Focus Tracks */}
              <div className="lg:col-span-5 rounded-2xl bg-[#080808] border border-white/5 p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-white/50 font-semibold flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-[#0066FF]" />
                    Active Tracks
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#0066FF]">
                    {activeCampus.phone || 'Live Cohort'}
                  </span>
                </div>

                <ul className="space-y-3">
                  {campusTracks.map((track, idx) => (
                    <li
                      key={`${track}-${idx}`}
                      className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#0b0b0b] border border-white/5 text-xs text-white/85"
                    >
                      <span>{track}</span>
                      <span className="text-[10px] font-mono text-[#0066FF]">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};

export default CampusCommand;
