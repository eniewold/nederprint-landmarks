// Tuinstraat 199–225 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174433",
  origin: [120428.02,487734.01],
  groundHeight: 43.429,
  groundSamplePoints: [[-1.24,3.735],[-7.527,1.545],[5.048,5.925],[-1.585,4.726]],
  groundNapM: 0.439,
  parts: [
  {
    vertices: [
      [11.783,6.83,-0.55],
      [13.474,1.955,-0.55],
      [-11.889,-6.881,-0.55],
      [-13.367,-1.931,-0.55],
      [-12.659,-4.302,-0.55],
      [12.592,4.496,-0.55],
      [-11.889,-6.881,6.846],
      [13.474,1.955,6.875],
      [12.592,4.496,10.196],
      [11.783,6.83,7.108],
      [-13.367,-1.931,7.073],
      [-12.659,-4.302,10.165],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [6,2,1],
      [1,7,6],
      [5,8,7],
      [7,1,5],
      [3,10,0],
      [9,0,10],
      [10,3,4],
      [4,11,10],
      [6,4,2],
      [4,6,11],
      [0,9,5],
      [8,5,9],
      [8,6,7],
      [6,8,11],
      [10,11,9],
      [8,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.779,6.84],[-13.37,-1.92]],
    margin: 0.44,
    bays: 12,
    entrance: 0,
    storeys: [[0.53,4.14,0.562],[5.22,7.05,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.69,
    sill: false,
    ledge: 4.66,
  },
  {
    line: [[-11.893,-6.87],[13.47,1.965]],
    margin: 0.44,
    bays: 12,
    entrance: -1,
    storeys: [[0.53,4.03,0.566],[5.11,6.84,0.566]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-199225-amsterdam",
  name: "Tuinstraat 199–225 (Amsterdam)",
  description: "Tuinstraat 199–225 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 12 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00997/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
