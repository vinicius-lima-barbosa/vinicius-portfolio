import { useEffect, useRef, useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

type FadeImageProps = ImgHTMLAttributes<HTMLImageElement>;

const FadeImage = ({ className, onLoad, ...props }: FadeImageProps) => {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      {...props}
      data-loaded={loaded}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      className={`media-blur ${className ?? ''}`}
    />
  );
};

export default FadeImage;
