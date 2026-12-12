// Scheepstimmermanstraat 86 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108300",
  origin: [125245.08,487242.94],
  groundHeight: 44.291,
  groundSamplePoints: [[-3.214,-4.622],[4.603,-3.251]],
  groundNapM: 1.301,
  parts: [
  {
    vertices: [
      [-3.954,7.419,-0.55],
      [1.205,8.328,-0.55],
      [3.961,-7.43,-0.55],
      [-1.196,-8.335,-0.55],
      [1.599,6.073,-0.55],
      [3.004,-1.959,-0.55],
      [-2.009,5.277,12.138],
      [-2.009,5.277,9.858],
      [-0.671,-2.636,9.897],
      [-0.671,-2.636,12.142],
      [3.004,-1.959,10.006],
      [3.004,-1.959,12.192],
      [3.961,-7.43,10.034],
      [1.599,6.073,9.966],
      [1.205,8.328,9.954],
      [1.599,6.073,12.188],
      [-3.954,7.419,9.801],
      [-1.196,-8.335,9.881],
    ],
    faces: [
      [3,5,2],
      [5,3,0],
      [0,1,4],
      [5,0,4],
      [6,7,8],
      [8,9,6],
      [9,8,10],
      [10,11,9],
      [5,10,2],
      [12,2,10],
      [1,14,4],
      [13,4,14],
      [7,6,13],
      [15,13,6],
      [16,0,3],
      [3,17,16],
      [0,16,1],
      [14,1,16],
      [17,3,2],
      [2,12,17],
      [13,15,10],
      [5,4,13],
      [11,10,15],
      [10,5,13],
      [13,14,7],
      [12,10,8],
      [16,7,14],
      [17,12,8],
      [7,16,8],
      [17,8,16],
      [6,9,11],
      [11,15,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.195,-8.328],[3.962,-7.423]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.57,0.72],[3.76,5.0,0.65],[6.01,7.26,0.65],[8.27,9.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.87,
    sill: false,
    ledge: 2.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-86-amsterdam",
  name: "Scheepstimmermanstraat 86",
  description: "De gevel aan de waterzijde is circa 5,24 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001483/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
