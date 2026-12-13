// Runstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174858",
  origin: [120728.16,486889.13],
  groundHeight: 44.352,
  groundSamplePoints: [[0.272,4.262],[-0.82,4.334],[1.363,4.189],[0.341,5.309]],
  groundNapM: 1.362,
  parts: [
  {
    vertices: [
      [2.013,-3.061,-0.55],
      [-2.356,-2.806,-0.55],
      [-2.0,3.043,-0.55],
      [2.367,2.754,-0.55],
      [-2.356,-2.806,12.368],
      [2.013,-3.061,12.391],
      [2.367,2.754,12.09],
      [-2.0,3.043,12.065],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.366,2.77],[-2.001,3.059]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,2.95,0.72],[4.18,5.94,0.58],[6.9,8.66,0.58],[9.51,11.27,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.06,
    sill: true,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "runstraat-3-amsterdam",
  name: "Runstraat 3 (Amsterdam)",
  description: "Runstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03432/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004431?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
