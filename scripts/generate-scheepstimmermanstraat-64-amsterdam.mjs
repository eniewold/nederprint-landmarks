// Scheepstimmermanstraat 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097094",
  origin: [125201.17,487235.24],
  groundHeight: 44.398,
  groundSamplePoints: [[-2.713,-4.539],[4.083,-3.347]],
  groundNapM: 1.408,
  parts: [
  {
    vertices: [
      [-3.452,7.504,-0.55],
      [0.686,8.232,-0.55],
      [3.441,-7.529,-0.55],
      [-0.695,-8.254,-0.55],
      [1.435,3.948,-0.55],
      [-1.904,7.776,-0.55],
      [-1.904,7.776,9.816],
      [-1.904,7.776,8.67],
      [-3.452,7.504,9.789],
      [0.686,8.232,8.586],
      [-0.695,-8.254,9.849],
      [3.441,-7.529,9.92],
      [1.435,3.948,8.509],
      [1.435,3.948,9.876],
      [-2.677,4.98,9.805],
      [-2.677,4.98,8.663],
      [-1.659,4.385,8.62],
      [-1.659,4.385,9.823],
      [-2.549,4.166,8.648],
      [-2.549,4.166,9.807],
    ],
    faces: [
      [3,4,2],
      [4,0,5],
      [4,5,1],
      [0,4,3],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [10,3,2],
      [2,11,10],
      [12,13,11],
      [2,4,12],
      [12,11,2],
      [8,0,3],
      [3,10,8],
      [7,6,14],
      [14,15,7],
      [16,17,13],
      [13,12,16],
      [1,9,12],
      [12,4,1],
      [18,19,17],
      [17,16,18],
      [15,14,19],
      [19,18,15],
      [9,7,16],
      [16,12,9],
      [15,18,16],
      [15,16,7],
      [13,17,19],
      [10,11,13],
      [14,6,8],
      [10,13,19],
      [14,8,19],
      [10,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.694,-8.246],[3.442,-7.52]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.06,0.72],[4.25,6.21,0.65],[7.22,9.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.82,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-64-amsterdam",
  name: "Scheepstimmermanstraat 64",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001488/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
