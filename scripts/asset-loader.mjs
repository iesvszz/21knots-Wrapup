// Lets Node import the image files the data modules reference (returns the file URL).
export async function load(url, context, next) {
  if (/\.(webp|png|jpe?g|svg)$/.test(url)) return { format: 'module', shortCircuit: true, source: `export default ${JSON.stringify(url)};` };
  return next(url, context);
}
