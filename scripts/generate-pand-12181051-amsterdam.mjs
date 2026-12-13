// ARTIS · Bijgebouw aan het Artisplein (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181051",
  origin: [122740.28,486635.48],
  groundHeight: 43.866,
  groundSamplePoints: [[3.398,-1.955],[4.208,-0.502],[2.588,-3.409],[4.315,-2.466]],
  groundNapM: 0.876,
  parts: [
  {
    vertices: [
      [-3.276,-1.426,-0.55],
      [-3.668,-1.127,-0.55],
      [-0.595,4.179,-0.55],
      [3.894,1.575,-0.55],
      [0.596,-4.207,-0.55],
      [-3.442,-1.816,-0.55],
      [0.39,3.607,-0.55],
      [3.592,1.75,-0.55],
      [0.962,-3.566,-0.55],
      [0.39,3.607,3.625],
      [0.39,3.607,4.408],
      [0.204,3.277,4.406],
      [-0.595,4.179,3.012],
      [-3.668,-1.127,2.882],
      [0.596,-4.207,2.498],
      [0.962,-3.566,3.372],
      [0.962,-3.566,4.249],
      [3.894,1.575,3.442],
      [-3.442,-1.816,2.675],
      [-3.276,-1.426,3.674],
      [-3.276,-1.426,3.48],
      [-3.176,-1.503,3.633],
      [0.507,-3.465,3.922],
      [3.592,1.75,3.708],
      [3.592,1.75,3.874],
      [3.594,1.681,3.829],
      [-0.686,-1.602,6.361],
      [1.153,1.624,6.407],
    ],
    faces: [
      [7,3,8],
      [8,4,5],
      [6,1,2],
      [6,7,8],
      [8,5,0],
      [1,6,0],
      [6,8,0],
      [10,11,9],
      [2,12,6],
      [9,6,12],
      [10,9,12],
      [13,2,1],
      [2,13,12],
      [15,16,14],
      [4,8,14],
      [15,14,8],
      [3,17,15],
      [15,8,3],
      [14,5,4],
      [5,14,18],
      [18,0,5],
      [20,18,19],
      [0,18,20],
      [19,21,20],
      [13,1,0],
      [0,20,13],
      [15,22,16],
      [23,24,17],
      [3,7,17],
      [23,17,7],
      [6,9,7],
      [23,7,9],
      [24,23,25],
      [22,26,21],
      [21,19,18],
      [14,16,22],
      [14,21,18],
      [21,14,22],
      [13,27,11],
      [11,10,12],
      [27,13,20],
      [27,21,26],
      [13,11,12],
      [27,20,21],
      [22,15,17],
      [27,26,25],
      [17,24,25],
      [22,17,26],
      [17,25,26],
      [11,27,25],
      [23,9,25],
      [11,25,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.59,-4.207],[3.89,1.578]],
    storeys: [[0.62,3.7,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.97],
    pilasters: 0,
  },
  {
    line: [[-0.59,4.179],[-3.662,-1.126]],
    storeys: [[0.62,3.25,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.52],
    pilasters: 0,
  },
  {
    line: [[3.89,1.578],[-0.59,4.179]],
    storeys: [[0.62,3.6,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.87],
    pilasters: 0,
  },
  {
    line: [[-3.444,-1.814],[0.59,-4.207]],
    storeys: [[0.62,3.61,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.88],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.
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
  "pand-12181051-amsterdam",
  "ARTIS · Bijgebouw aan het Artisplein (Amsterdam)",
  "ARTIS · Bijgebouw aan het Artisplein in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
