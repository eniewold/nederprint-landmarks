// Langebrugsteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175259",
  origin: [121334.31,486943.18],
  groundHeight: 44.203,
  groundSamplePoints: [[-0.05,-4.313],[-1.04,-4.462],[0.94,-4.165],[0.106,-5.351]],
  groundNapM: 1.213,
  parts: [
  {
    vertices: [
      [-1.846,2.604,-0.55],
      [2.32,3.229,-0.55],
      [1.726,-2.691,-0.55],
      [-2.233,-3.286,-0.55],
      [2.32,3.229,12.336],
      [-1.846,2.604,12.419],
      [1.726,-2.691,12.507],
      [-2.233,-3.286,12.587],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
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
    line: [[-2.23,-3.275],[1.729,-2.681]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.36,0.72],[4.44,6.31,0.58],[7.21,9.07,0.58],[9.97,11.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.48,
    sill: true,
    ledge: 3.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "langebrugsteeg-5-amsterdam",
  name: "Langebrugsteeg 5 (Amsterdam)",
  description: "Langebrugsteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track05_Sphere_00011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004125?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
