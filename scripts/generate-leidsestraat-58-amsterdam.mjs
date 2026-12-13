// Leidsestraat 58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172447",
  origin: [120824.84,486531.2],
  groundHeight: 44.522,
  groundSamplePoints: [[3.14,-5.034],[3.865,-4.485],[2.414,-5.582],[3.773,-5.871]],
  groundNapM: 1.532,
  parts: [
  {
    vertices: [
      [-3.646,4.429,-0.55],
      [-2.222,5.5,-0.55],
      [3.776,-2.874,-0.55],
      [0.875,-5.069,-0.55],
      [-2.222,5.5,14.806],
      [-3.646,4.429,14.868],
      [3.776,-2.874,14.762],
      [0.875,-5.069,14.889],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [5,0,3],
      [3,7,5],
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
    line: [[0.875,-5.054],[3.775,-2.86]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.54,0.58],[8.44,10.83,0.58],[11.73,14.11,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.75,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-58-amsterdam",
  name: "Leidsestraat 58 (Amsterdam)",
  description: "Leidsestraat 58 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00031/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
