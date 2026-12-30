"use client";
import React, { useState, useEffect } from 'react';

/**
 * Determines whether the Christmas cap logo should be active:
 * - Active from December 1st through December 31st
 * - Active on January 1st
 * - Automatically removed on January 2nd each year
 * - Automatically re-activated on December 1st each year
 */
export function isHolidaySeason(date = new Date()) {
  const month = date.getMonth(); // 0 = January, ..., 11 = December
  const day = date.getDate();

  // Active December 1st - December 31st
  if (month === 11) {
    return true;
  }

  // Active on January 1st (removed on January 2nd)
  if (month === 0 && day === 1) {
    return true;
  }

  return false;
}

export function BrandLogo({
  className = "h-9 sm:h-10 w-auto",
  alt = "Seranex Logo",
  width = 40,
  height = 40,
}) {
  const [isHoliday, setIsHoliday] = useState(isHolidaySeason());

  useEffect(() => {
    const updateLogoAndFavicon = () => {
      const active = isHolidaySeason();
      setIsHoliday(active);

      if (typeof document !== 'undefined') {
        const favicons = document.querySelectorAll("link[rel*='icon']");
        const targetFavicon = active
          ? '/design/seranex-christmas-logo.png'
          : '/favicon.png';

        favicons.forEach((fav) => {
          fav.href = targetFavicon;
        });
      }
    };

    updateLogoAndFavicon();

    // Re-check every 60 seconds so if a tab stays open past midnight on Jan 1 -> Jan 2,
    // or past midnight on Nov 30 -> Dec 1, it seamlessly updates in real time.
    const timer = setInterval(updateLogoAndFavicon, 60000);
    return () => clearInterval(timer);
  }, []);

  const logoSrc = isHoliday
    ? '/design/seranex-christmas-logo.png'
    : '/design/seranex-mark.webp';

  return (
    <img
      src={logoSrc}
      alt={alt}
      width={width}
      height={height}
      className={`${className} ${isHoliday ? 'scale-[1.3] origin-center -my-1' : ''}`}
      onError={(e) => {
        // Safe fallback to standard mark if seasonal image cannot be fetched
        if (e.currentTarget.src.indexOf('seranex-mark.webp') === -1) {
          e.currentTarget.src = '/design/seranex-mark.webp';
        }
      }}
    />
  );
}

export default BrandLogo;
