// IJburglaan 716 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012091650",
  origin: [128104.2,485463.08],
  groundHeight: 46.359,
  groundSamplePoints: [[-4.035,-4.588],[-5.046,-3.699],[-3.024,-5.476],[-4.728,-5.377]],
  groundNapM: 3.369,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.117,5.348,-0.55],
      [5.161,1.796,-0.55],
      [-1.121,-5.354,-0.55],
      [-5.165,-1.8,-0.55],
      [-2.864,0.818,-0.55],
      [0.846,-3.115,-0.55],
      [1.117,5.348,12.446],
      [-2.864,0.818,9.484],
      [-2.864,0.818,12.301],
      [-0.676,-1.287,9.489],
      [-0.676,-1.287,12.304],
      [0.846,-3.115,9.49],
      [0.846,-3.115,12.3],
      [-1.121,-5.354,9.458],
      [5.161,1.796,12.457],
      [-5.165,-1.8,9.447],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [12,9,11],
      [9,12,10],
      [5,11,13],
      [13,2,5],
      [0,6,1],
      [14,1,6],
      [15,3,2],
      [2,13,15],
      [1,14,11],
      [11,5,1],
      [12,11,14],
      [15,4,3],
      [4,15,7],
      [6,8,10],
      [12,14,10],
      [6,10,14],
      [11,9,13],
      [15,13,9],
      [7,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.166,-1.797],[-1.122,-5.35]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.92,0.72],[4.11,5.94,0.65],[6.95,8.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.41,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-716-amsterdam",
  name: "IJburglaan 716",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000505/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
