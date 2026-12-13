// Pand 12175767 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175767",
  origin: [121108.68,488631.77],
  groundHeight: 44.347,
  groundSamplePoints: [[3.185,-0.281],[3.139,-0.796],[3.23,0.234],[4.231,-0.373]],
  groundNapM: 1.357,
  parts: [
  {
    vertices: [
      [1.929,0.858,-0.55],
      [1.747,-1.201,-0.55],
      [-1.941,-0.877,-0.55],
      [-1.757,1.185,-0.55],
      [0.822,0.956,-0.55],
      [0.602,-1.101,-0.55],
      [0.822,0.956,2.81],
      [-1.757,1.185,2.462],
      [-1.941,-0.877,2.382],
      [0.602,-1.101,2.725],
      [1.747,-1.201,2.149],
      [1.929,0.858,2.252],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [8,3,2],
      [3,8,7],
      [10,5,1],
      [5,10,9],
      [0,11,10],
      [10,1,0],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.749,-1.192],[1.931,0.868]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.931,0.868],[-1.755,1.194]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175767-amsterdam",
  name: "Pand 12175767 (Amsterdam)",
  description: "Pand 12175767 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
