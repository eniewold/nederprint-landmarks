// Pand 12174668 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174668",
  origin: [120744.27,486556.7],
  groundHeight: 43.856,
  groundSamplePoints: [[-2.429,-2.298],[-3.52,-1.114],[-1.338,-3.482],[-3.201,-3.009]],
  groundNapM: 0.866,
  parts: [
  {
    vertices: [
      [-3.617,0.971,-0.55],
      [-0.756,3.736,-0.55],
      [3.612,-0.996,-0.55],
      [0.745,-3.766,-0.55],
      [-2.189,2.351,-0.55],
      [2.121,-2.436,-0.55],
      [-0.756,3.736,2.789],
      [-2.189,2.351,4.847],
      [3.612,-0.996,2.757],
      [-3.617,0.971,2.815],
      [0.745,-3.766,2.94],
      [2.121,-2.436,4.898],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [7,9,11],
      [10,11,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.617,0.985],[0.745,-3.751]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.71,0.662]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.611,-0.981],[-0.757,3.75]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.62,0.662]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174668-amsterdam",
  name: "Pand 12174668 (Amsterdam)",
  description: "Pand 12174668 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
