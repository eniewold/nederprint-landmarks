// Kalverstraat 194 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168003",
  origin: [121251.89,486778.49],
  groundHeight: 43.976,
  groundSamplePoints: [[3.96,2.974],[3.274,3.752],[4.645,2.195],[4.748,3.667]],
  groundNapM: 0.986,
  parts: [
  {
    vertices: [
      [1.578,3.644,-0.55],
      [4.319,0.531,-0.55],
      [-1.673,-3.649,-0.55],
      [-4.262,-0.537,-0.55],
      [4.319,0.531,10.94],
      [1.578,3.644,10.975],
      [-1.673,-3.649,10.937],
      [-4.262,-0.537,10.971],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.317,0.525],[1.576,3.638]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.98,0.72],[5.06,7.21,0.58],[8.11,10.27,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.91,
    sill: true,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "kalverstraat-194-amsterdam",
  name: "Kalverstraat 194 (Amsterdam)",
  description: "Kalverstraat 194 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01276/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003948?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
