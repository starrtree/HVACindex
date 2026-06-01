import { readFile } from 'node:fs/promises';

const equipmentFiles = [
  'src/data/equipment/rtu.mock.json',
  'src/data/equipment/ahu.mock.json',
  'src/data/equipment/vav-box.mock.json'
];

const systemFiles = [
  'src/data/systems/packaged-rtu-single-zone.mock.json',
  'src/data/systems/ahu-vav-reheat.mock.json',
  'src/data/systems/kitchen-hood-mua-exhaust.mock.json'
];

const requiredEquipmentFields = [
  'id', 'name', 'acronyms', 'category', 'purpose', 'whereInstalled', 'whatItLooksLike',
  'inputs', 'outputs', 'connectedEquipment', 'operatingSequence', 'commonApplications',
  'sizingTerms', 'performanceTerms', 'maintenanceConcerns', 'safetyCodeConcerns',
  'beginnerExplanation', 'intermediateExplanation', 'advancedExplanation', 'simulationIdeas',
  'systemExamples', 'sources'
];

const requiredSystemFields = [
  'id', 'name', 'description', 'includedEquipmentIds', 'connections', 'sequenceSummary',
  'diagramNodes', 'diagramEdges', 'simulationPlaceholder', 'sources'
];

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

const equipmentRecords = await Promise.all(equipmentFiles.map(readJson));
const systemBundles = await Promise.all(systemFiles.map(readJson));

for (const equipment of equipmentRecords) {
  for (const field of requiredEquipmentFields) {
    assert(field in equipment, `Equipment ${equipment.id ?? '(missing id)'} is missing ${field}`);
  }
  assert(Array.isArray(equipment.sources), `Equipment ${equipment.id} sources must be an array`);
  assert(equipment.purpose.verificationStatus, `Equipment ${equipment.id} purpose needs verificationStatus`);
}

for (const system of systemBundles) {
  for (const field of requiredSystemFields) {
    assert(field in system, `System ${system.id ?? '(missing id)'} is missing ${field}`);
  }
  assert(Array.isArray(system.diagramNodes), `System ${system.id} diagramNodes must be an array`);
  assert(Array.isArray(system.diagramEdges), `System ${system.id} diagramEdges must be an array`);
}

console.log(`Validated ${equipmentRecords.length} equipment records and ${systemBundles.length} system bundles.`);
