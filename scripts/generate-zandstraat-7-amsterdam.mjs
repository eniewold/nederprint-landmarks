// Zandstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171383",
  origin: [121748.94,487049.93],
  groundHeight: 43.872,
  groundSamplePoints: [[-3.056,-6.902],[-1.866,-7.349],[-4.247,-6.455],[-3.425,-7.885]],
  groundNapM: 0.882,
  parts: [
  {
    vertices: [
      [0.175,6.482,-0.55],
      [4.987,4.819,-0.55],
      [-0.2,-6.53,-0.55],
      [-4.963,-4.745,-0.55],
      [-4.532,-3.805,-0.55],
      [0.196,-5.662,-0.55],
      [0.175,6.482,12.178],
      [-4.532,-3.805,12.352],
      [-4.963,-4.745,10.378],
      [4.987,4.819,12.106],
      [-0.2,-6.53,10.46],
      [0.196,-5.662,12.282],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [8,3,2],
      [2,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [10,11,7],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.963,-4.745],[-0.201,-6.531]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.15,0.553],[5.23,7.53,0.553],[8.43,10.73,0.553]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.37,
    sill: true,
    ledge: 4.67,
  },
  {
    line: [[4.987,4.818],[0.174,6.482]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.24,0.554],[4.32,6.1,0.554],[7.0,8.77,0.554],[9.67,11.45,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandstraat-7-amsterdam",
  name: "Zandstraat 7 (Amsterdam)",
  description: "Zandstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
