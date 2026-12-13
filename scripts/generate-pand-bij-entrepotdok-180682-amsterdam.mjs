// ARTIS · Dienstgebouw aan het Entrepotdok (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180682",
  origin: [123207.95,486568.58],
  groundHeight: 44.264,
  groundSamplePoints: [[0.549,5.697],[-8.613,9.795],[9.71,1.599],[0.977,6.655]],
  groundNapM: 1.274,
  parts: [
  {
    vertices: [
      [14.852,-11.478,-0.55],
      [-14.484,1.678,-0.55],
      [-18.512,12.246,-0.55],
      [-18.329,12.658,-0.55],
      [18.317,-3.733,-0.55],
      [-14.484,1.678,4.24],
      [14.852,-11.478,4.262],
      [18.317,-3.733,4.53],
      [-18.512,12.246,4.487],
      [-18.329,12.658,4.501],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [4,7,6],
      [6,0,4],
      [5,2,1],
      [2,5,8],
      [8,3,2],
      [3,8,9],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[18.314,-3.734],[-18.328,12.655]],
    storeys: [[0.62,4.02,0.66]],
    bays: 11,
    arch: 0.64,
    entrance: 5,
    margin: 0.44,
    depth: 0.4,
    bands: [4.29],
    pilasters: 5,
  },
  {
    line: [[-14.484,1.679],[14.852,-11.475]],
    storeys: [[0.62,3.79,0.66]],
    bays: 9,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.06],
    pilasters: 4,
  },
  {
    line: [[14.852,-11.475],[18.314,-3.734]],
    storeys: [[0.62,3.85,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.12],
    pilasters: 0,
  },
];

// De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte.
const details = [
];
const building = rokinBuilding({
  ...closeRoofContacts(survey, details),
  ring: facades.flatMap(({ line }) => line),
});
facades.forEach((face, i) => {
  const side = building.wall(2 * i, 2 * i + 1);
  const { bays, storeys, entrance, margin, depth, bands, arch, pilasters } = face;
  const pitch = (side.width - 2 * margin) / bays;
  for (const [j, [low, high, ratio]] of storeys.entries()) {
    for (let k=0; k<bays; k++) {
      const door = j === 0 && k === entrance;
      const x = margin + (k + 0.5) * pitch;
      side.opening(x, pitch * ratio, door ? 0.12 : low, high, depth, j ? 0 : arch);
    }
  }
  for(const z of bands) side.band(margin, side.width-margin, z-.52, z, .24);
  if(pilasters) side.pilasters(pilasters, .58, storeys.at(-1)[1]+.23, .62);
});
await building.save(
  "pand-bij-entrepotdok-180682-amsterdam",
  "ARTIS · Dienstgebouw aan het Entrepotdok (Amsterdam)",
  "ARTIS · Dienstgebouw aan het Entrepotdok in Amsterdam. De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0002_000012/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://service.pdok.nl/lv/bag/wfs/v2_0","https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://service.pdok.nl/rws/ahn/wcs/v1_0","https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012180682"],
);
