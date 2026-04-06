export function preloadFlag(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(src);
    image.onerror = () => reject(new Error('flag-load-failed'));
    image.src = src;
  });
}
