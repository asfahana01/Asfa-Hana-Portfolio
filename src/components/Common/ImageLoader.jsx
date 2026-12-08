import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ImageLoader = ({
  src,
  alt,
  className = "",
  objectFit = "cover",
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 bg-[#16131F] overflow-hidden"
          >
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F0D9E4]/10 to-transparent w-full h-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {(!src || hasError) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#4A3F4B]/40 text-[#C1A0AC] gap-2">
          <span className="text-xs font-outfit uppercase tracking-widest opacity-80">
            Preview Unavailable
          </span>
        </div>
      )}

      {src && !hasError && (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setHasError(true);
            setIsLoaded(true);
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className={`w-full h-full ${className}`}
          style={{ objectFit }}
          {...props}
        />
      )}
    </div>
  );
};

export default ImageLoader;
