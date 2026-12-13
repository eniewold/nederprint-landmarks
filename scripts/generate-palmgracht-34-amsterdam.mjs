// Palmgracht 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176796",
  origin: [120718.52,488396.53],
  groundHeight: 43.619,
  groundSamplePoints: [[-3.609,-0.793],[-3.879,0.44],[-3.338,-2.026],[-4.634,-1.018]],
  groundNapM: 0.629,
  parts: [
  {
    vertices: [
      [-2.831,1.966,-0.55],
      [1.753,2.973,-0.55],
      [2.835,-1.96,-0.55],
      [-1.749,-2.966,-0.55],
      [0.735,-2.421,-0.55],
      [-0.3,2.522,-0.55],
      [-0.3,2.522,10.818],
      [-2.831,1.966,6.286],
      [1.753,2.973,6.616],
      [2.835,-1.96,6.506],
      [-1.749,-2.966,6.357],
      [0.735,-2.421,10.804],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [7,0,3],
      [3,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [7,11,6],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.831,1.963],[-1.749,-2.97]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.84,0.549],[4.92,6.55,0.549]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.19,
    sill: true,
    ledge: 4.36,
  },
  {
    line: [[2.835,-1.964],[1.753,2.969]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.07,0.549],[5.15,6.91,0.549]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-34-amsterdam",
  name: "Palmgracht 34 (Amsterdam)",
  description: "Palmgracht 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
