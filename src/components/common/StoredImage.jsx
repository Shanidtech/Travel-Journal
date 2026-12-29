import { useEffect, useState } from 'react';
import { getImageBlob, isIdbImageRef } from '../../services/imageStorage';
import { FALLBACK_IMAGE } from '../../utils/images';

export default function StoredImage({
  src,
  alt = '',
  className = '',
  ...props
}) {
  const isIdb = isIdbImageRef(src);
  const [resolvedSrc, setResolvedSrc] = useState(() =>
    isIdb ? FALLBACK_IMAGE : src || FALLBACK_IMAGE
  );
  const [failedSrc, setFailedSrc] = useState(null);

  useEffect(() => {
    let active = true;
    let objectUrl = null;

    if (!isIdb) {
      return undefined;
    }

    getImageBlob(src)
      .then((blob) => {
        if (!active) return;
        if (!blob) {
          setResolvedSrc(FALLBACK_IMAGE);
          return;
        }
        objectUrl = URL.createObjectURL(blob);
        setResolvedSrc(objectUrl);
      })
      .catch(() => {
        if (active) {
          setResolvedSrc(FALLBACK_IMAGE);
        }
      });

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src, isIdb]);

  const effectiveSrc =
    failedSrc === src ? FALLBACK_IMAGE : isIdb ? resolvedSrc : src || FALLBACK_IMAGE;

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(src)}
      {...props}
    />
  );
}
