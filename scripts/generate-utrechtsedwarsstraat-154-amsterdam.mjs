// Utrechtsedwarsstraat 154 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182273",
  origin: [121939.48,486111.65],
  groundHeight: 44.096,
  groundSamplePoints: [[2.194,-7.292],[0.751,-7.733],[3.637,-6.852],[2.501,-8.296]],
  groundNapM: 1.106,
  parts: [
  {
    vertices: [
      [-4.735,5.069,-0.55],
      [1.143,6.861,-0.55],
      [4.686,-5.119,-0.55],
      [-1.086,-6.881,-0.55],
      [-4.525,5.132,-0.55],
      [1.324,6.249,-0.55],
      [2.041,-5.926,-0.55],
      [-4.525,5.132,10.1],
      [-4.525,5.132,10.039],
      [-4.735,5.069,9.833],
      [-0.933,3.353,13.626],
      [1.324,6.249,10.815],
      [1.324,6.249,9.911],
      [1.143,6.861,9.977],
      [0.633,6.072,10.781],
      [-1.086,-6.881,9.671],
      [2.041,-5.926,13.665],
      [4.686,-5.119,10.287],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [4,3,0],
      [6,4,5],
      [3,4,6],
      [0,9,4],
      [8,4,9],
      [7,8,9],
      [7,10,8],
      [1,13,12],
      [12,5,1],
      [11,12,13],
      [12,11,14],
      [15,0,3],
      [0,15,9],
      [17,6,2],
      [6,17,16],
      [5,12,2],
      [17,2,12],
      [15,3,6],
      [6,16,15],
      [4,8,13],
      [13,1,4],
      [15,16,10],
      [10,7,9],
      [9,15,10],
      [17,12,10],
      [10,16,17],
      [14,10,12],
      [14,11,13],
      [8,10,14],
      [14,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.144,6.859],[-4.734,5.067]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.86,0.643],[4.94,7.02,0.58],[7.92,10.0,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.64,
    sill: true,
    ledge: 4.38,
  },
  {
    line: [[-1.086,-6.882],[4.686,-5.12]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.96,0.635],[5.04,7.19,0.58],[8.09,10.23,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-154-amsterdam",
  name: "Utrechtsedwarsstraat 154 (Amsterdam)",
  description: "Utrechtsedwarsstraat 154 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01778/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
