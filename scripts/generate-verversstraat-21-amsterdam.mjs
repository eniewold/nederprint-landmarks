// Verversstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178107",
  origin: [121781.46,486931.32],
  groundHeight: 44.028,
  groundSamplePoints: [[-3.172,2.153],[-3.855,1.132],[-2.489,3.175],[-4.045,2.737]],
  groundNapM: 1.038,
  parts: [
  {
    vertices: [
      [3.45,0.648,-0.55],
      [0.639,-3.47,-0.55],
      [-3.414,-0.64,-0.55],
      [-1.723,1.909,-0.55],
      [-0.684,3.447,-0.55],
      [0.639,-3.47,7.814],
      [3.45,0.648,7.839],
      [-1.723,1.909,8.117],
      [-3.414,-0.64,8.1],
      [-0.684,3.447,8.127],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [8,3,2],
      [3,8,7],
      [5,2,1],
      [2,5,8],
      [7,4,3],
      [4,7,9],
      [4,9,6],
      [6,0,4],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.684,3.446],[-3.415,-0.64]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.47,0.534],[3.66,5.03,0.534],[6.04,7.41,0.534]],
    depth: 0.41,
    arch: 0,
    crown: 8.05,
    sill: false,
    ledge: 2.99,
  },
  {
    line: [[0.639,-3.47],[3.45,0.648]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.63,0.542],[4.82,7.17,0.542]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-21-amsterdam",
  name: "Verversstraat 21 (Amsterdam)",
  description: "Verversstraat 21 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
