// Spuistraat 308 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176924",
  origin: [121042.79,486943.88],
  groundHeight: 43.447,
  groundSamplePoints: [[0.543,-2.774],[2.258,-2.171],[-1.172,-3.378],[0.892,-3.765]],
  groundNapM: 0.457,
  parts: [
  {
    vertices: [
      [3.92,2.775,-0.55],
      [3.526,-0.279,-0.55],
      [-3.334,-2.692,-0.55],
      [-4.291,-0.173,-0.55],
      [3.916,2.945,-0.55],
      [3.64,0.61,-0.55],
      [-3.724,-1.667,-0.55],
      [3.916,2.945,9.46],
      [-4.291,-0.173,10.074],
      [3.92,2.775,9.678],
      [-3.724,-1.667,12.206],
      [-3.334,-2.692,10.424],
      [3.526,-0.279,10.988],
      [3.64,0.61,12.319],
    ],
    faces: [
      [3,4,0],
      [6,1,2],
      [1,6,3],
      [3,0,5],
      [1,3,5],
      [3,8,7],
      [7,4,3],
      [4,7,0],
      [9,0,7],
      [11,6,2],
      [6,11,10],
      [11,2,1],
      [1,12,11],
      [0,9,5],
      [13,5,9],
      [8,3,6],
      [6,10,8],
      [5,13,12],
      [12,1,5],
      [13,10,11],
      [11,12,13],
      [7,8,9],
      [13,9,10],
      [10,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.525,-0.294],[3.915,2.93]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.7,0.72],[4.78,6.75,0.58],[7.65,9.62,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.26,
    sill: true,
    ledge: 4.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-308-amsterdam",
  name: "Spuistraat 308 (Amsterdam)",
  description: "Spuistraat 308 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01336/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
