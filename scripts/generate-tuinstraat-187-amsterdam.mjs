// Tuinstraat 187 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170110",
  origin: [120458.9,487744.0],
  groundHeight: 43.604,
  groundSamplePoints: [[-1.493,4.279],[-2.398,3.981],[-0.588,4.577],[-1.821,5.276]],
  groundNapM: 0.614,
  parts: [
  {
    vertices: [
      [3.02,-2.27,-0.55],
      [-0.936,-3.572,-0.55],
      [-2.877,2.389,-0.55],
      [0.744,3.583,-0.55],
      [-0.936,-3.572,5.111],
      [3.02,-2.27,5.007],
      [0.744,3.583,5.061],
      [-2.877,2.389,5.156],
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
    line: [[0.74,3.593],[-2.881,2.4]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.4,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 5.04,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-187-amsterdam",
  name: "Tuinstraat 187 (Amsterdam)",
  description: "Tuinstraat 187 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00991/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
