// Frederiksplein 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178436",
  origin: [121689.88,486004.21],
  groundHeight: 44.198,
  groundSamplePoints: [[-2.82,9.359],[-1.63,9.718],[-4.01,9.0],[-3.124,10.364]],
  groundNapM: 1.208,
  parts: [
  {
    vertices: [
      [2.381,1.518,-0.55],
      [2.145,0.626,-0.55],
      [4.768,-7.611,-0.55],
      [0.194,-9.022,-0.55],
      [-4.81,7.349,-0.55],
      [-0.049,8.786,-0.55],
      [0.863,6.015,-0.55],
      [0.863,6.015,15.276],
      [-0.049,8.786,15.226],
      [2.381,1.518,15.356],
      [-4.81,7.349,15.341],
      [0.194,-9.022,15.643],
      [4.768,-7.611,15.531],
      [2.145,0.626,15.381],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [6,0,1],
      [4,1,3],
      [4,6,1],
      [5,8,6],
      [7,6,8],
      [6,7,0],
      [9,0,7],
      [4,10,8],
      [8,5,4],
      [10,4,3],
      [3,11,10],
      [12,3,2],
      [3,12,11],
      [1,13,2],
      [12,2,13],
      [0,9,1],
      [13,1,9],
      [11,12,13],
      [8,10,7],
      [13,9,7],
      [11,13,10],
      [13,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.193,-9.023],[4.768,-7.612]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.37,0.519],[4.45,6.38,0.519],[7.28,9.21,0.519],[10.11,12.04,0.519],[12.94,14.87,0.519]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.51,
    sill: true,
    ledge: 3.89,
  },
  {
    line: [[-0.05,8.785],[-4.81,7.348]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.19,0.541],[5.27,7.77,0.541],[8.67,11.18,0.541],[12.08,14.58,0.541]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "frederiksplein-24-amsterdam",
  name: "Frederiksplein 24 (Amsterdam)",
  description: "Frederiksplein 24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00180/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
