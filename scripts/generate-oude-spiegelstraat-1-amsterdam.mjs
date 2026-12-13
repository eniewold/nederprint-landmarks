// Oude Spiegelstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177459",
  origin: [120971.35,487040.11],
  groundHeight: 44.265,
  groundSamplePoints: [[0.353,2.954],[-0.828,3.122],[1.534,2.786],[0.501,3.994]],
  groundNapM: 1.275,
  parts: [
  {
    vertices: [
      [-2.601,-1.306,-0.55],
      [-2.199,1.97,-0.55],
      [2.623,1.283,-0.55],
      [2.233,-1.899,-0.55],
      [-2.199,1.97,9.846],
      [-2.601,-1.306,9.296],
      [2.623,1.283,9.769],
      [2.233,-1.899,9.235],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.524,1.281],[-2.199,1.954]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.47,0.517],[4.55,6.36,0.517],[7.26,9.06,0.517]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.7,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-spiegelstraat-1-amsterdam",
  name: "Oude Spiegelstraat 1 (Amsterdam)",
  description: "Oude Spiegelstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track06_Sphere_00008/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004766?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
