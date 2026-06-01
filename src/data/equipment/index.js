export const equipmentPaths = [
  '/src/data/equipment/rtu.mock.json',
  '/src/data/equipment/ahu.mock.json',
  '/src/data/equipment/vav-box.mock.json'
];

export async function loadEquipmentRecords() {
  return Promise.all(equipmentPaths.map(async (path) => {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Unable to load equipment data from ${path}`);
    }
    return response.json();
  }));
}
