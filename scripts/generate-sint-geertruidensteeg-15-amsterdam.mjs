// Sint Geertruidensteeg 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175460",
  origin: [121314.51,487581.33],
  groundHeight: 43.681,
  groundSamplePoints: [[-0.852,3.631],[3.6,4.677],[-5.303,2.586],[-1.092,4.653]],
  groundNapM: 0.691,
  parts: [
  {
    vertices: [
      [-9.444,0.212,-0.55],
      [3.538,3.375,-0.55],
      [8.361,4.393,-0.55],
      [9.454,-0.293,-0.55],
      [-1.249,-2.79,-0.55],
      [-8.343,-4.507,-0.55],
      [2.305,3.075,-0.55],
      [8.871,2.21,-0.55],
      [-8.744,-2.791,-0.55],
      [2.879,0.76,8.018],
      [2.879,0.76,6.55],
      [3.018,0.202,7.315],
      [2.305,3.075,3.381],
      [-9.444,0.212,3.253],
      [8.361,4.393,4.781],
      [3.538,3.375,4.663],
      [-8.343,-4.507,5.196],
      [-1.249,-2.79,5.069],
      [-8.744,-2.791,7.349],
      [9.454,-0.293,4.771],
      [8.871,2.21,7.912],
      [2.305,3.075,4.688],
    ],
    faces: [
      [7,1,2],
      [1,7,3],
      [4,5,8],
      [4,0,6],
      [4,1,3],
      [0,4,8],
      [1,4,6],
      [9,10,11],
      [0,13,6],
      [12,6,13],
      [1,15,2],
      [14,2,15],
      [17,5,4],
      [5,17,16],
      [16,8,5],
      [8,16,18],
      [19,4,3],
      [4,19,17],
      [2,14,7],
      [20,7,14],
      [7,20,19],
      [19,3,7],
      [13,0,8],
      [8,18,13],
      [12,21,15],
      [1,6,12],
      [12,15,1],
      [21,12,10],
      [10,9,21],
      [14,15,20],
      [9,20,15],
      [21,9,15],
      [12,13,18],
      [18,11,10],
      [10,12,18],
      [17,18,16],
      [11,19,20],
      [20,9,11],
      [18,17,11],
      [19,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.36,4.408],[-9.446,0.226]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.33,0.676]],
    depth: 0.41,
    arch: 0,
    crown: 3.97,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-geertruidensteeg-15-amsterdam",
  name: "Sint Geertruidensteeg 15 (Amsterdam)",
  description: "Sint Geertruidensteeg 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005011?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
