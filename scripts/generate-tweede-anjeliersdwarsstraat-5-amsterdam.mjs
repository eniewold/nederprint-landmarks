// Tweede Anjeliersdwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173145",
  origin: [120572.48,487883.85],
  groundHeight: 43.284,
  groundSamplePoints: [[-4.047,-1.28],[-3.741,-2.227],[-4.354,-0.333],[-5.046,-1.603]],
  groundNapM: 0.294,
  parts: [
  {
    vertices: [
      [3.41,-0.914,-0.55],
      [-2.146,-2.768,-0.55],
      [-3.373,1.02,-0.55],
      [2.213,2.666,-0.55],
      [2.579,1.573,-0.55],
      [-2.998,-0.136,-0.55],
      [2.579,1.573,10.584],
      [2.213,2.666,7.652],
      [-3.373,1.02,7.524],
      [-2.998,-0.136,10.617],
      [-2.146,-2.768,10.553],
      [3.41,-0.914,10.523],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,3],
      [7,3,8],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.376,1.03],[-2.15,-2.758]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.65,3.13,0.72],[3.93,5.85,0.65],[6.86,8.78,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.7,
    sill: false,
    ledge: 3.54,
  },
  {
    line: [[3.406,-0.903],[2.21,2.676]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.06,0.72],[4.25,6.2,0.65],[7.21,9.17,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-anjeliersdwarsstraat-5-amsterdam",
  name: "Tweede Anjeliersdwarsstraat 5 (Amsterdam)",
  description: "Tweede Anjeliersdwarsstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01135/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002567?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
