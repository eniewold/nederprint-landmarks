// Kerkstraat 199 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175648",
  origin: [121163.09,486270.17],
  groundHeight: 44.985,
  groundSamplePoints: [[2.075,8.964],[3.869,8.544],[0.28,9.385],[2.314,9.987]],
  groundNapM: 1.995,
  parts: [
  {
    vertices: [
      [1.832,-8.474,-0.55],
      [-5.35,-6.797,-0.55],
      [-1.822,8.503,-0.55],
      [5.357,6.821,-0.55],
      [-1.962,7.9,-0.55],
      [4.565,7.007,-0.55],
      [5.357,6.821,13.232],
      [4.565,7.007,3.623],
      [4.565,7.007,13.216],
      [4.5,6.426,3.628],
      [4.5,6.426,13.222],
      [-1.822,8.503,3.587],
      [-1.962,7.9,3.592],
      [1.832,-8.474,13.36],
      [-1.962,7.9,13.094],
      [-5.35,-6.797,13.217],
    ],
    faces: [
      [4,2,5],
      [5,3,0],
      [0,1,4],
      [4,5,0],
      [7,8,6],
      [3,5,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [11,2,4],
      [4,12,11],
      [2,11,5],
      [7,5,11],
      [3,6,0],
      [13,0,6],
      [12,4,1],
      [12,15,14],
      [15,12,1],
      [15,1,0],
      [0,13,15],
      [12,14,9],
      [10,9,14],
      [6,8,10],
      [15,13,10],
      [10,14,15],
      [6,10,13],
      [7,11,12],
      [12,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.351,-6.81],[1.831,-8.487]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.12,0.566],[4.31,6.38,0.566],[7.39,9.47,0.566],[10.48,12.56,0.566]],
    depth: 0.41,
    arch: 0,
    crown: 13.2,
    sill: false,
    ledge: 3.64,
  },
  {
    line: [[5.356,6.809],[-1.823,8.491]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.92,0.71]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-199-amsterdam",
  name: "Kerkstraat 199 (Amsterdam)",
  description: "Kerkstraat 199 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00337/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
