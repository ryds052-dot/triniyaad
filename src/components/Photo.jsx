// width/height are the intrinsic size of the 1280 file, so the browser can reserve the space.
const SIZES = {
  'doubles-apple-j': [1280, 1600],
  doubles: [1280, 1600],
  dough: [1280, 1600],
  'buss-up-shut': [1280, 1600],
  'bake-shark': [1280, 1600],
  'corn-soup': [593, 593],
  'aloo-pie': [996, 890],
  courtyard: [1080, 804],
  board: [1280, 1706],
};

const Photo = ({ name, alt, sizes = '100vw', priority = false, className }) => {
  const [width, height] = SIZES[name];
  const small = `/images/food/${name}-640.webp`;
  const large = `/images/food/${name}-1280.webp`;
  return (
    <img
      className={className}
      src={large}
      srcSet={width > 640 ? `${small} 640w, ${large} ${width}w` : undefined}
      sizes={width > 640 ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    />
  );
};

export default Photo;
