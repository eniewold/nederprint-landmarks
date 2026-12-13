// Willemsstraat 155 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172683",
  origin: [120614.11,488201.15],
  groundHeight: 43.404,
  groundSamplePoints: [[4.031,0.964],[3.721,2.272],[4.341,-0.344],[5.052,1.206]],
  groundNapM: 0.414,
  parts: [
  {
    vertices: [
      [-3.327,1.992,-0.55],
      [2.097,3.279,-0.55],
      [3.337,-1.952,-0.55],
      [-2.081,-3.262,-0.55],
      [-2.738,-0.49,-0.55],
      [-2.87,2.101,-0.55],
      [-0.492,2.665,-0.55],
      [3.276,-1.691,-0.55],
      [-2.87,2.101,8.198],
      [-3.327,1.992,8.18],
      [-0.492,2.665,11.724],
      [3.337,-1.952,7.539],
      [3.276,-1.691,7.92],
      [-2.081,-3.262,7.574],
      [0.035,0.38,11.709],
      [0.035,0.38,11.877],
      [0.061,0.264,11.708],
      [2.097,3.279,7.998],
      [-2.738,-0.49,11.618],
      [-0.119,0.321,11.847],
      [-0.119,0.321,11.474],
      [-1.164,-0.086,11.64],
    ],
    faces: [
      [4,0,5],
      [7,6,1],
      [3,7,2],
      [7,3,4],
      [6,4,5],
      [6,7,4],
      [0,9,5],
      [8,5,9],
      [5,8,6],
      [10,6,8],
      [7,12,11],
      [11,2,7],
      [11,3,2],
      [3,11,13],
      [15,16,14],
      [6,10,17],
      [17,1,6],
      [1,17,12],
      [12,7,1],
      [9,0,4],
      [4,18,9],
      [20,21,19],
      [20,19,14],
      [15,14,19],
      [13,4,3],
      [4,13,18],
      [12,17,14],
      [14,16,12],
      [10,14,17],
      [18,21,8],
      [8,9,18],
      [20,8,21],
      [12,13,11],
      [13,12,16],
      [16,15,19],
      [13,21,18],
      [21,16,19],
      [13,16,21],
      [10,20,14],
      [20,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.337,-1.963],[2.097,3.268]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.61,0.582],[5.69,7.99,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.63,
    sill: true,
    ledge: 5.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-155-12172683-amsterdam",
  name: "Willemsstraat 155 (Amsterdam)",
  description: "Willemsstraat 155 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
