// Sint Annenstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179009",
  origin: [121593.69,487427.98],
  groundHeight: 43.671,
  groundSamplePoints: [[-2.768,-5.902],[-3.802,-5.426],[-1.734,-6.379],[-3.208,-6.856]],
  groundNapM: 0.681,
  parts: [
  {
    vertices: [
      [-4.27,-3.718,-0.55],
      [0.286,5.621,-0.55],
      [0.42,5.676,-0.55],
      [4.192,3.831,-0.55],
      [-0.134,-5.624,-0.55],
      [2.527,4.646,-0.55],
      [-1.884,-4.818,-0.55],
      [0.286,5.621,9.08],
      [-4.27,-3.718,8.792],
      [-1.884,-4.818,12.77],
      [0.42,5.676,9.229],
      [2.527,4.646,12.779],
      [4.192,3.831,9.864],
      [-0.134,-5.624,9.743],
    ],
    faces: [
      [5,1,2],
      [6,5,3],
      [3,4,6],
      [1,6,0],
      [1,5,6],
      [8,1,0],
      [1,8,7],
      [8,0,6],
      [6,9,8],
      [1,7,2],
      [10,2,7],
      [2,10,5],
      [11,5,10],
      [5,11,12],
      [12,3,5],
      [3,12,13],
      [13,4,3],
      [13,6,4],
      [6,13,9],
      [7,11,10],
      [11,7,8],
      [11,8,9],
      [12,11,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.192,3.827],[0.285,5.617]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.78,0.72],[4.86,6.88,0.58],[7.78,9.8,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.44,
    sill: true,
    ledge: 4.3,
    top: {"center":2.15,"width":3.22,"peak":12.83,"eave":10.29,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.271,-3.723],[-0.135,-5.629]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.68,0.72],[4.76,6.71,0.58],[7.61,9.56,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-annenstraat-12-amsterdam",
  name: "Sint Annenstraat 12 (Amsterdam)",
  description: "Sint Annenstraat 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005008?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
