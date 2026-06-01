export const systemPaths = [
  '/src/data/systems/packaged-rtu-single-zone.mock.json',
  '/src/data/systems/ahu-vav-reheat.mock.json',
  '/src/data/systems/kitchen-hood-mua-exhaust.mock.json'
];

export async function loadSystemBundles() {
  return Promise.all(systemPaths.map(async (path) => {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Unable to load system data from ${path}`);
    }
    return response.json();
  }));
}
