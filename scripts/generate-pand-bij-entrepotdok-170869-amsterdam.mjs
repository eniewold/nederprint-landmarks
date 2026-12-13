// ARTIS · Laag bijgebouw bij de kade (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012170869",
  origin: [123236.97,486556.98],
  groundHeight: 44.006,
  groundSamplePoints: [[2.887,6.469],[-0.607,8.035],[6.381,4.902],[-0.177,8.993]],
  groundNapM: 1.016,
  parts: [
  {
    vertices: [
      [9.318,2.103,-0.55],
      [4.652,-8.371,-0.55],
      [-9.326,-2.079,-0.55],
      [-4.657,8.368,-0.55],
      [4.094,4.445,-0.55],
      [5.893,3.638,-0.55],
      [7.562,2.89,-0.55],
      [2.92,-7.592,-0.55],
      [1.275,-6.851,-0.55],
      [-0.557,-6.027,-0.55],
      [-2.422,-5.187,-0.55],
      [-3.822,-4.557,-0.55],
      [-5.892,-3.625,-0.55],
      [-7.391,-2.951,-0.55],
      [-2.721,7.501,-0.55],
      [-1.174,6.807,-0.55],
      [0.912,5.872,-0.55],
      [2.265,5.265,-0.55],
      [-3.822,-4.557,4.908],
      [-2.422,-5.187,4.164],
      [0.912,5.872,4.866],
      [-1.174,6.807,4.16],
      [1.275,-6.851,4.175],
      [2.92,-7.592,4.958],
      [4.652,-8.371,4.0],
      [9.318,2.103,3.982],
      [2.265,5.265,4.147],
      [-0.557,-6.027,4.912],
      [-2.721,7.501,4.902],
      [-4.657,8.368,4.07],
      [-5.892,-3.625,4.207],
      [-9.326,-2.079,4.095],
      [-7.391,-2.951,4.927],
      [7.562,2.89,4.952],
      [5.893,3.638,4.158],
      [4.094,4.445,4.881],
    ],
    faces: [
      [7,6,0],
      [0,1,7],
      [4,10,17],
      [15,12,14],
      [14,13,2],
      [2,3,14],
      [10,16,17],
      [9,5,8],
      [8,6,7],
      [12,15,11],
      [13,14,12],
      [5,9,4],
      [6,8,5],
      [16,11,15],
      [10,4,9],
      [11,16,10],
      [19,11,10],
      [11,19,18],
      [15,21,16],
      [20,16,21],
      [22,8,7],
      [7,23,22],
      [0,25,1],
      [24,1,25],
      [24,7,1],
      [7,24,23],
      [16,20,26],
      [26,17,16],
      [19,10,9],
      [9,27,19],
      [3,29,14],
      [28,14,29],
      [14,28,21],
      [21,15,14],
      [30,12,11],
      [11,18,30],
      [31,2,13],
      [13,32,31],
      [29,3,2],
      [2,31,29],
      [30,13,12],
      [13,30,32],
      [22,9,8],
      [9,22,27],
      [6,33,25],
      [25,0,6],
      [5,34,6],
      [33,6,34],
      [17,26,4],
      [35,4,26],
      [4,35,34],
      [34,5,4],
      [20,21,18],
      [30,18,21],
      [32,28,31],
      [29,31,28],
      [21,28,30],
      [32,30,28],
      [23,24,25],
      [25,33,23],
      [23,33,22],
      [34,22,33],
      [20,18,19],
      [19,26,20],
      [27,22,34],
      [34,35,27],
      [27,35,19],
      [26,19,35],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.326,-2.076],[4.654,-8.368]],
    storeys: [[0.62,3.81,0.66]],
    bays: 4,
    arch: 0.64,
    entrance: 2,
    margin: 0.44,
    depth: 0.4,
    bands: [4.08],
    pilasters: 0,
  },
  {
    line: [[9.321,2.098],[-4.657,8.368]],
    storeys: [[0.62,3.79,0.66]],
    bays: 4,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.06],
    pilasters: 0,
  },
  {
    line: [[4.654,-8.368],[9.321,2.098]],
    storeys: [[0.62,3.84,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.11],
    pilasters: 0,
  },
  {
    line: [[-4.657,8.368],[-9.326,-2.076]],
    storeys: [[0.62,3.86,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.13],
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
  "pand-bij-entrepotdok-170869-amsterdam",
  "ARTIS · Laag bijgebouw bij de kade (Amsterdam)",
  "ARTIS · Laag bijgebouw bij de kade in Amsterdam. De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0002_000015/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://service.pdok.nl/lv/bag/wfs/v2_0","https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://service.pdok.nl/rws/ahn/wcs/v1_0","https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170869"],
);
