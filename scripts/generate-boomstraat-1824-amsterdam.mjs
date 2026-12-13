// Boomstraat 18–24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172853",
  origin: [120839.34,488067.96],
  groundHeight: 43.857,
  groundSamplePoints: [[-1.639,5.67],[0.719,6.356],[-3.997,4.985],[-1.932,6.679]],
  groundNapM: 0.867,
  parts: [
  {
    vertices: [
      [3.454,5.757,-0.55],
      [5.981,-2.931,-0.55],
      [-3.418,-5.787,-0.55],
      [-5.977,3.015,-0.55],
      [3.835,-3.584,-0.55],
      [-3.928,-4.031,-0.55],
      [3.835,-3.584,11.083],
      [3.835,-3.584,9.779],
      [5.981,-2.931,11.079],
      [-3.418,-5.787,9.155],
      [3.454,5.757,11.079],
      [-5.977,3.015,11.096],
      [-3.928,-4.031,9.569],
      [-3.928,-4.031,11.095],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [7,4,1],
      [7,8,6],
      [8,7,1],
      [9,2,4],
      [4,7,9],
      [3,11,10],
      [10,0,3],
      [12,3,5],
      [12,13,11],
      [3,12,11],
      [13,12,7],
      [7,6,13],
      [0,10,8],
      [8,1,0],
      [9,5,2],
      [5,9,12],
      [13,6,11],
      [10,11,6],
      [8,10,6],
      [9,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.418,-5.8],[5.981,-2.943]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.91,0.685],[4.1,5.9,0.65],[6.91,8.72,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.36,
    sill: false,
    ledge: 3.43,
  },
  {
    line: [[3.454,5.745],[-5.978,3.003]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.58,0.685],[3.77,5.31,0.65],[6.32,7.85,0.65],[8.86,10.4,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-1824-amsterdam",
  name: "Boomstraat 18–24 (Amsterdam)",
  description: "Boomstraat 18–24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00478/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
