// Veemarkt 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012146592",
  origin: [124458.51,486723.92],
  groundHeight: 44.213,
  groundSamplePoints: [[0.029,-7.356],[1.914,-7.347],[-1.856,-7.364],[0.034,-8.405]],
  groundNapM: 1.223,
  parts: [
  {
    vertices: [
      [3.793,-5.98,-0.55],
      [-3.747,-6.012,-0.55],
      [-3.801,6.003,-0.55],
      [3.738,6.038,-0.55],
      [-0.236,6.02,-0.55],
      [-3.777,0.59,-0.55],
      [3.738,6.038,4.371],
      [-0.236,6.02,4.38],
      [-3.777,0.59,6.637],
      [-3.777,0.59,4.433],
      [-0.67,0.513,4.426],
      [-0.67,0.513,5.804],
      [3.793,-5.98,4.47],
      [-3.747,-6.012,4.487],
      [-3.801,6.003,6.622],
      [-0.089,2.608,5.639],
      [-0.089,2.608,4.408],
      [-0.236,6.02,5.665],
      [-0.605,2.13,5.78],
      [-0.605,2.13,4.413],
    ],
    faces: [
      [5,3,0],
      [5,0,1],
      [4,5,2],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [11,9,10],
      [9,11,8],
      [3,6,0],
      [12,0,6],
      [9,5,1],
      [1,13,9],
      [12,1,0],
      [1,12,13],
      [9,2,5],
      [9,8,14],
      [2,9,14],
      [7,17,16],
      [15,16,17],
      [2,14,7],
      [7,4,2],
      [17,7,14],
      [15,19,16],
      [19,15,18],
      [19,18,10],
      [11,10,18],
      [6,7,16],
      [13,12,10],
      [10,9,13],
      [16,19,10],
      [10,12,16],
      [6,16,12],
      [14,8,18],
      [15,17,14],
      [11,18,8],
      [18,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.747,-6.022],[3.793,-5.989]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.79,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.43,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-110-amsterdam",
  name: "Veemarkt 110",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000232/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
