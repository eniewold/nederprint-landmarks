// Raamstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169925",
  origin: [120535.06,486591.44],
  groundHeight: 43.735,
  groundSamplePoints: [[-3.316,6.017],[-1.822,6.822],[-4.81,5.212],[-3.814,6.941]],
  groundNapM: 0.745,
  parts: [
  {
    vertices: [
      [5.739,-3.14,-0.55],
      [-0.463,-6.436,-0.55],
      [-5.662,3.215,-0.55],
      [0.313,6.437,-0.55],
      [-0.463,-6.436,12.576],
      [5.739,-3.14,12.504],
      [0.313,6.437,12.604],
      [-5.662,3.215,12.673],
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
    line: [[0.312,6.439],[-5.663,3.218]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.39,0.523],[4.47,6.36,0.523],[7.26,9.15,0.523],[10.05,11.93,0.523]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.57,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "raamstraat-25-amsterdam",
  name: "Raamstraat 25 (Amsterdam)",
  description: "Raamstraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track17_Sphere_00028/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004609?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
