// Pand 12180702 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180702",
  origin: [123242.15,487041.43],
  groundHeight: 44.067,
  groundSamplePoints: [[-1.852,-1.826],[-0.956,-2.737],[-2.747,-0.916],[-2.6,-2.563]],
  groundNapM: 1.077,
  parts: [
  {
    vertices: [
      [-2.681,0.952,-0.55],
      [-0.902,2.701,-0.55],
      [2.681,-0.941,-0.55],
      [0.903,-2.69,-0.55],
      [2.681,-0.941,3.319],
      [-0.902,2.701,3.306],
      [0.903,-2.69,3.227],
      [-2.681,0.952,3.214],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.681,0.941],[0.902,-2.7]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.56,0.555]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180702-amsterdam",
  name: "Pand 12180702 (Amsterdam)",
  description: "Pand 12180702 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
