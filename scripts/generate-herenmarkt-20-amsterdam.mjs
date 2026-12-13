// Herenmarkt 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179842",
  origin: [121227.82,488106.75],
  groundHeight: 44.28,
  groundSamplePoints: [[6.962,-4.09],[8.434,-3.145],[7.946,-4.456],[8.921,-1.834]],
  groundNapM: 1.29,
  parts: [
  {
    vertices: [
      [-6.612,0.169,-0.55],
      [-7.6,0.55,-0.55],
      [-8.146,2.296,-0.55],
      [-5.95,1.451,-0.55],
      [-4.624,4.839,-0.55],
      [7.161,0.309,-0.55],
      [5.21,-4.937,-0.55],
      [-6.807,-0.338,-0.55],
      [-7.6,0.55,14.593],
      [-6.612,0.169,14.598],
      [-4.624,4.839,14.596],
      [-5.95,1.451,14.598],
      [7.161,0.309,14.665],
      [5.21,-4.937,14.669],
      [-8.146,2.296,14.586],
      [-6.807,-0.338,14.599],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [6,3,5],
      [6,0,3],
      [8,1,0],
      [0,9,8],
      [10,4,3],
      [3,11,10],
      [4,10,5],
      [12,5,10],
      [5,12,6],
      [13,6,12],
      [2,14,3],
      [11,3,14],
      [14,2,1],
      [1,8,14],
      [15,7,6],
      [6,13,15],
      [9,0,7],
      [7,15,9],
      [14,8,11],
      [12,10,11],
      [15,13,9],
      [9,11,8],
      [12,11,13],
      [11,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.209,-4.931],[7.159,0.314]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.04,0.601],[5.12,7.47,0.58],[8.37,10.73,0.58],[11.63,13.98,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.62,
    sill: true,
    ledge: 4.56,
  },
  {
    line: [[-4.625,4.844],[-6.673,-0.386]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.02,0.603],[5.1,7.44,0.58],[8.34,10.68,0.58],[11.58,13.92,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenmarkt-20-amsterdam",
  name: "Herenmarkt 20 (Amsterdam)",
  description: "Herenmarkt 20 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02595/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
