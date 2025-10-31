import React, { useState, useEffect, useRef } from "react";
import styles from "../styles/gallery.module.scss";

const images = Object.entries(
  import.meta.glob("../assets/Gallery/*.{jpg,JPG,jpeg,png,webp}", { eager: true, import: "default" })
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([_, src]) => src);

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const galleryRef = useRef(null);

  const HEADER_HEIGHT = 140; // px, подберите под ваш header
  const FOOTER_HEIGHT = 70;  // px, подберите под ваш footer

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleScroll = () => {
    if (!galleryRef.current) return;
    const { scrollLeft, scrollTop, clientWidth, clientHeight } = galleryRef.current;
    const index = isMobile
      ? Math.round(scrollTop / clientHeight)
      : Math.round(scrollLeft / clientWidth);
    setCurrentIndex(index);
  };

  const goToSlide = (i) => {
    if (!galleryRef.current) return;
    const el = galleryRef.current;
    const offset = isMobile
      ? i * (el.clientHeight - HEADER_HEIGHT - FOOTER_HEIGHT)
      : i * el.clientWidth;
    el.scrollTo({ [isMobile ? "top" : "left"]: offset, behavior: "smooth" });
  };

  return (
    <div
      className={styles.galleryWrapper}
      style={{ paddingTop: HEADER_HEIGHT, paddingBottom: FOOTER_HEIGHT }}
    >
      <div
        ref={galleryRef}
        className={`${styles.gallery} ${isMobile ? styles.vertical : ""}`}
        onScroll={handleScroll}
      >
        {images.map((src, i) => (
          <div
            key={i}
            className={styles.imageWrapper}
            style={{ minHeight: `calc(100% - ${HEADER_HEIGHT + FOOTER_HEIGHT}px)` }}
          >
            <img
              src={src}
              alt={`Gallery ${i + 1}`}
              className={i === currentIndex ? styles.active : ""}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
        ))}
      </div>

      {!isMobile && (
        <div className={styles.indicators}>
          {images.map((_, i) => (
            <div
              key={i}
              className={`${styles.indicator} ${i === currentIndex ? styles.active : ""}`}
              onClick={() => goToSlide(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
