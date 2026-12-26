import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, RefreshCw, ImageOff, Maximize2 } from 'lucide-react';

const configuredApiBase = import.meta.env.VITE_BACKEND_API?.replace(/\/+$/, '');
const apiRoot = configuredApiBase
  ? configuredApiBase.endsWith('/api')
    ? configuredApiBase
    : `${configuredApiBase}/api`
  : '';
const backendOrigin = configuredApiBase
  ? configuredApiBase.replace(/\/api$/, '')
  : '';

const resolveMediaUrl = (url) => {
  if (!url || typeof url !== 'string') return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('data:') || url.startsWith('blob:')) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return backendOrigin ? `${backendOrigin}${cleanPath}` : cleanPath;
};

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const fetchGallery = useCallback(async () => {
    setLoading(true);
    setError('');

    if (!apiRoot) {
      setError('VITE_BACKEND_API is not configured in your .env file.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${apiRoot}/gallery`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to load gallery images.');
      }

      setImages(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching images.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery]);

  useEffect(() => {
    if (!selectedImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedImage]);

  return (
    <section className="relative bg-[#080808] min-h-screen py-24 md:py-32 px-6 md:px-16 overflow-hidden border-t border-white/5">
      {/* Subtle Background Glow */}
      <div className="absolute top-20 right-0 w-[450px] h-[450px] bg-[#0066FF]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <span className="text-[#0066FF] tracking-[0.7em] uppercase text-[10px] font-bold mb-4 block">
            Visual Archive
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-white tracking-tight uppercase">
            Moments & <span className="italic font-serif text-white/50">Highlights.</span>
          </h2>
          <p className="text-white/50 text-xs md:text-sm mt-4 tracking-[0.15em] font-light">
            Live sessions, campus milestones, and community moments with Hamza Kayani.
          </p>
          <div className="w-16 h-[1px] bg-[#0066FF] mx-auto mt-8" />
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-2xl bg-[#0b0b0b] border border-white/5 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="max-w-lg mx-auto rounded-3xl bg-[#0b0b0b] border border-white/10 p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/30 flex items-center justify-center mx-auto text-[#0066FF]">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-white text-lg font-light tracking-tight">
              Unable to Load Gallery
            </h3>
            <p className="text-white/50 text-xs leading-relaxed">{error}</p>
            <button
              type="button"
              onClick={fetchGallery}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0066FF] hover:bg-[#0052cc] text-white text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && images.length === 0 && (
          <div className="max-w-lg mx-auto rounded-3xl bg-[#0b0b0b] border border-white/10 p-10 text-center space-y-3">
            <ImageOff className="w-8 h-8 text-white/30 mx-auto" />
            <h3 className="text-white/80 text-base font-light">
              No gallery images found yet.
            </h3>
            <p className="text-white/40 text-xs">
              Once images are uploaded to the backend, they will appear here automatically.
            </p>
          </div>
        )}

        {/* Gallery Grid */}
        {!loading && !error && images.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((item, index) => {
              const rawUrl = item.imageUrl || item.image || item.url || '';
              const imgSrc = resolveMediaUrl(rawUrl);
              if (!imgSrc) return null;

              const title = item.title || item.caption || `Gallery Highlight ${index + 1}`;
              const category = item.category || item.tag || '';

              return (
                <motion.div
                  key={item._id || item.id || index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                  onClick={() => setSelectedImage({ imgSrc, title, category })}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#0b0b0b] border border-white/10 hover:border-[#0066FF]/60 transition-colors duration-500 cursor-pointer"
                >
                  <img
                    src={imgSrc}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Corner Expand Icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>

                  {/* Caption */}
                  <div className="absolute bottom-0 inset-x-0 p-5 text-left">
                    {category && (
                      <span className="text-[#0066FF] text-[9px] uppercase tracking-[0.35em] font-bold block mb-1">
                        {category}
                      </span>
                    )}
                    <p className="text-white text-sm font-light tracking-wide line-clamp-1">
                      {title}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#0b0b0b] border border-white/15 hover:border-[#0066FF] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center space-y-4"
            >
              <img
                src={selectedImage.imgSrc}
                alt={selectedImage.title}
                className="max-h-[80vh] w-auto rounded-2xl border border-white/10 object-contain shadow-2xl"
              />
              <div className="text-center">
                {selectedImage.category && (
                  <span className="text-[#0066FF] text-[10px] uppercase tracking-[0.4em] font-bold block mb-1">
                    {selectedImage.category}
                  </span>
                )}
                <p className="text-white/90 text-sm md:text-base font-light">
                  {selectedImage.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
