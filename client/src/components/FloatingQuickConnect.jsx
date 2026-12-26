import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, Mail, X, Sparkles } from 'lucide-react';

const WHATSAPP_NUMBER = '923152939539'; // Pakistan format without leading 0
const PHONE_NUMBER = '+923152939539';

const FloatingQuickConnect = () => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const whatsappUrl = `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    'Hello Hamza Kayani, I would like to connect regarding Trade Alpha Zone.'
  )}&type=phone_number&app_absent=0`;

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[9990] flex flex-col items-end gap-3"
    >
      {/* Expandable Quick Actions */}
      {open && (
        <div className="w-60 rounded-2xl bg-[#0b0b0b]/95 backdrop-blur-xl border border-white/10 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] space-y-1.5">
          <div className="px-3 py-1.5 border-b border-white/5 flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[0.35em] text-[#0066FF] font-bold flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              Quick Connect
            </span>
            <span className="text-[9px] text-white/40 uppercase tracking-widest">
              TAZ Desk
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-white transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-[#0066FF]/15 border border-[#0066FF]/35 flex items-center justify-center text-[#0066FF] shrink-0">
              <MessageCircle className="w-4 h-4" />
            </span>
            <div className="text-left min-w-0">
              <p className="text-xs font-medium text-white leading-none">
                WhatsApp Chat
              </p>
              <p className="text-[10px] text-white/45 mt-1 truncate">
                Instant mentorship & info
              </p>
            </div>
          </a>

          <a
            href={`tel:${PHONE_NUMBER}`}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-white transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/80 shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div className="text-left min-w-0">
              <p className="text-xs font-medium text-white leading-none">
                Direct Call
              </p>
              <p className="text-[10px] text-white/45 mt-1 truncate">
                Shah Faisal Desk
              </p>
            </div>
          </a>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-white transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/80 shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <div className="text-left min-w-0">
              <p className="text-xs font-medium text-white leading-none">
                Contact & Inquiry
              </p>
              <p className="text-[10px] text-white/45 mt-1 truncate">
                Branches & admission form
              </p>
            </div>
          </Link>
        </div>
      )}

      {/* Main Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close quick connect menu' : 'Open quick connect menu'}
        className="group h-12 sm:h-13 px-4 sm:px-5 rounded-full bg-[#080808] hover:bg-[#0b0b0b] border border-[#0066FF]/60 hover:border-[#0066FF] text-white shadow-[0_12px_35px_rgba(0,102,255,0.22)] flex items-center gap-2.5 transition-all duration-200 cursor-pointer"
      >
        {open ? (
          <X className="w-4 h-4 text-[#0066FF]" />
        ) : (
          <MessageCircle className="w-4 h-4 text-[#0066FF] group-hover:scale-105 transition-transform" />
        )}
        <span className="text-[10px] uppercase tracking-[0.28em] font-semibold">
          {open ? 'Close' : 'Connect'}
        </span>
      </button>
    </div>
  );
};

export default FloatingQuickConnect;
