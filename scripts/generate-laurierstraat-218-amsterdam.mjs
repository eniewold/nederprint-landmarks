// Laurierstraat 218 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174300",
  origin: [120293.99,487183.89],
  groundHeight: 43.593,
  groundSamplePoints: [[2.768,-5.858],[4.131,-5.306],[1.406,-6.41],[3.163,-6.831]],
  groundNapM: 0.603,
  parts: [
  {
    vertices: [
      [-0.462,-5.724,-0.55],
      [-5.348,5.774,-0.55],
      [-3.412,6.557,-0.55],
      [-2.255,3.704,-0.55],
      [-0.096,3.144,-0.55],
      [1.932,3.965,-0.55],
      [4.988,-3.515,-0.55],
      [4.988,-3.515,12.477],
      [1.932,3.965,12.382],
      [-0.096,3.144,12.377],
      [-2.255,3.704,12.357],
      [-0.462,-5.724,12.464],
      [-3.412,6.557,12.321],
      [-5.348,5.774,12.316],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [1,3,0],
      [0,4,6],
      [4,0,3],
      [5,8,6],
      [7,6,8],
      [4,9,5],
      [8,5,9],
      [3,10,4],
      [9,4,10],
      [11,0,6],
      [6,7,11],
      [2,12,3],
      [10,3,12],
      [1,13,2],
      [12,2,13],
      [13,1,0],
      [0,11,13],
      [10,12,13],
      [7,8,9],
      [13,11,10],
      [7,9,11],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.463,-5.711],[4.986,-3.503]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.92,0.624],[4.11,6.0,0.624],[7.01,8.89,0.624],[9.9,11.78,0.624]],
    depth: 0.41,
    arch: 0,
    crown: 12.42,
    sill: false,
    ledge: 3.44,
  },
  {
    line: [[-2.256,3.717],[-3.413,6.571]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.89,0.72],[4.08,5.93,0.65],[6.94,8.79,0.65],[9.8,11.65,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-218-amsterdam",
  name: "Laurierstraat 218 (Amsterdam)",
  description: "Laurierstraat 218 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01557/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
