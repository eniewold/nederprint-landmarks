// Willemsstraat 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169665",
  origin: [120785.68,488245.92],
  groundHeight: 43.429,
  groundSamplePoints: [[5.161,-2.429],[6.187,-2.206]],
  groundNapM: 0.439,
  parts: [
  {
    vertices: [
      [-4.743,5.88,-0.55],
      [1.638,7.431,-0.55],
      [3.533,-0.354,-0.55],
      [3.209,-0.415,-0.55],
      [4.578,-6.082,-0.55],
      [-1.472,-7.555,-0.55],
      [1.517,-6.827,-0.55],
      [-1.467,6.676,-0.55],
      [-1.467,6.676,7.224],
      [-4.743,5.88,3.893],
      [1.638,7.431,3.846],
      [3.209,-0.415,4.063],
      [3.533,-0.354,3.714],
      [-1.472,-7.555,4.267],
      [4.578,-6.082,3.978],
      [1.517,-6.827,7.307],
    ],
    faces: [
      [3,5,0],
      [3,1,2],
      [3,4,6],
      [3,0,7],
      [1,3,7],
      [5,3,6],
      [0,9,7],
      [8,7,9],
      [7,8,10],
      [10,1,7],
      [12,3,2],
      [3,12,11],
      [1,10,12],
      [12,2,1],
      [9,0,5],
      [5,13,9],
      [3,11,14],
      [14,4,3],
      [14,6,4],
      [6,14,15],
      [13,5,6],
      [6,15,13],
      [9,13,15],
      [15,8,9],
      [12,10,11],
      [15,14,11],
      [8,11,10],
      [8,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.577,-6.094],[3.208,-0.427]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.88,0.62]],
    depth: 0.41,
    arch: 0,
    crown: 4.52,
    sill: true,
    ledge: null,
  },
  {
    line: [[1.638,7.419],[-4.743,5.868]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.74,0.669]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-63-amsterdam",
  name: "Willemsstraat 63 (Amsterdam)",
  description: "Willemsstraat 63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
