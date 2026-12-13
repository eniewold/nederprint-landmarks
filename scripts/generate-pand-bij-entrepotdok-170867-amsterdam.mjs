// ARTIS · Bijgebouw aan de kade (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012170867",
  origin: [123249.64,486550.28],
  groundHeight: 44.017,
  groundSamplePoints: [[2.494,5.518],[4.209,4.693],[0.778,6.343],[2.949,6.464]],
  groundNapM: 1.027,
  parts: [
  {
    vertices: [
      [5.423,2.845,-0.55],
      [1.528,-5.951,-0.55],
      [-5.143,-2.959,-0.55],
      [-4.968,-2.552,-0.55],
      [-5.25,-2.397,-0.55],
      [-1.991,4.907,-0.55],
      [-1.758,4.934,-0.55],
      [-1.356,5.874,-0.55],
      [0.228,5.166,-0.55],
      [2.725,4.051,-0.55],
      [5.423,2.845,2.895],
      [2.725,4.051,2.836],
      [-1.758,4.934,2.732],
      [-1.991,4.907,2.726],
      [-1.356,5.874,2.747],
      [-5.143,-2.959,2.608],
      [1.528,-5.951,2.754],
      [-5.25,-2.397,2.608],
      [-0.88,4.3,3.428],
      [-0.88,4.3,2.75],
      [2.196,3.079,2.818],
      [2.196,3.079,3.82],
      [-4.968,-2.552,2.614],
      [0.228,5.166,2.782],
      [2.725,4.051,3.797],
      [0.228,5.166,3.47],
      [-1.258,4.993,3.339],
      [-1.258,4.993,2.745],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,8],
      [1,9,0],
      [9,3,6],
      [3,5,6],
      [9,6,8],
      [3,9,1],
      [9,11,0],
      [10,0,11],
      [5,13,6],
      [12,6,13],
      [12,7,6],
      [7,12,14],
      [15,2,1],
      [1,16,15],
      [17,5,4],
      [5,17,13],
      [18,19,20],
      [20,21,18],
      [15,3,2],
      [3,15,22],
      [17,4,3],
      [3,22,17],
      [7,14,8],
      [23,8,14],
      [23,25,11],
      [9,8,23],
      [24,11,25],
      [11,9,23],
      [26,27,19],
      [19,18,26],
      [27,26,23],
      [25,23,26],
      [0,10,16],
      [16,1,0],
      [11,24,20],
      [21,20,24],
      [26,18,25],
      [24,25,21],
      [18,21,25],
      [16,10,20],
      [22,15,16],
      [13,17,19],
      [27,23,14],
      [11,20,10],
      [12,13,19],
      [27,14,12],
      [16,20,22],
      [22,19,17],
      [19,27,12],
      [19,22,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.527,-5.948],[5.422,2.848]],
    storeys: [[0.62,2.3,0.66]],
    bays: 3,
    arch: 0.22,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-1.355,5.871],[-5.145,-2.961]],
    storeys: [[0.62,2.18,0.66]],
    bays: 3,
    arch: 0.22,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[5.422,2.848],[-1.355,5.871]],
    storeys: [[0.62,2.37,0.66]],
    bays: 2,
    arch: 0.22,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-5.145,-2.961],[1.527,-5.948]],
    storeys: [[0.62,2.18,0.66]],
    bays: 2,
    arch: 0.22,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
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
  "pand-bij-entrepotdok-170867-amsterdam",
  "ARTIS · Bijgebouw aan de kade (Amsterdam)",
  "ARTIS · Bijgebouw aan de kade in Amsterdam. De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000807/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://service.pdok.nl/lv/bag/wfs/v2_0","https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://service.pdok.nl/rws/ahn/wcs/v1_0","https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170867"],
);
