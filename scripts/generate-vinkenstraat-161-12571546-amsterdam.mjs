// Vinkenstraat 161 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571546",
  origin: [120783.86,488513.49],
  groundHeight: 43.812,
  groundSamplePoints: [[4.172,4.459],[4.765,3.884],[3.58,5.033],[4.903,5.213]],
  groundNapM: 0.822,
  parts: [
  {
    vertices: [
      [-2.016,-4.612,-0.55],
      [-4.437,-2.372,-0.55],
      [2.049,4.642,-0.55],
      [4.418,2.344,-0.55],
      [-4.437,-2.372,9.046],
      [-2.016,-4.612,9.018],
      [4.418,2.344,9.055],
      [2.049,4.642,9.084],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.417,2.341],[2.048,4.638]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.26,5.87,0.58],[6.77,8.38,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.02,
    sill: true,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-161-12571546-amsterdam",
  name: "Vinkenstraat 161 (Amsterdam)",
  description: "Vinkenstraat 161 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00432/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
