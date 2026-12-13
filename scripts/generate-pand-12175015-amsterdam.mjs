// Pand 12175015 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175015",
  origin: [121187.69,486222.63],
  groundHeight: 43.828,
  groundSamplePoints: [[-1.374,-6.206],[1.666,-6.877],[-4.414,-5.534],[-1.6,-7.231]],
  groundNapM: 0.838,
  parts: [
  {
    vertices: [
      [-4.989,6.241,-0.55],
      [7.165,3.54,-0.55],
      [4.997,-6.218,-0.55],
      [-7.161,-3.532,-0.55],
      [7.165,3.54,3.039],
      [-4.989,6.241,2.995],
      [4.997,-6.218,2.979],
      [-7.161,-3.532,2.935],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.162,-3.544],[4.997,-6.231]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,2.27,0.513]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.997,-6.231],[7.165,3.527]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.31,0.588]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175015-amsterdam",
  name: "Pand 12175015 (Amsterdam)",
  description: "Pand 12175015 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
