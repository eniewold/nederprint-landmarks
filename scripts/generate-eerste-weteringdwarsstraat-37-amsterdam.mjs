// Eerste Weteringdwarsstraat 37 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177118",
  origin: [121028.47,486132.26],
  groundHeight: 43.845,
  groundSamplePoints: [[-1.199,-5.402],[-2.23,-5.175],[-1.424,-6.428],[-0.393,-6.655]],
  groundNapM: 0.855,
  parts: [
  {
    vertices: [
      [-0.758,4.979,-0.55],
      [0.299,4.753,-0.55],
      [0.131,3.969,-0.55],
      [2.991,3.356,-0.55],
      [1.154,-4.543,-0.55],
      [-2.971,-3.634,-0.55],
      [-1.141,4.242,-0.55],
      [-1.118,4.345,-0.55],
      [-0.93,4.296,-0.55],
      [1.112,3.758,-0.55],
      [-0.714,-4.131,-0.55],
      [0.131,3.969,10.163],
      [0.299,4.753,10.148],
      [1.112,3.758,11.517],
      [-1.141,4.242,8.407],
      [-2.971,-3.634,8.375],
      [-0.714,-4.131,11.496],
      [-1.118,4.345,8.405],
      [2.991,3.356,8.623],
      [1.154,-4.543,8.615],
      [-0.93,4.296,8.668],
      [-0.758,4.979,8.688],
    ],
    faces: [
      [6,7,8],
      [8,0,1],
      [9,3,4],
      [2,5,6],
      [8,1,2],
      [10,9,4],
      [5,2,10],
      [6,8,2],
      [9,10,2],
      [1,12,2],
      [11,2,12],
      [2,11,9],
      [13,9,11],
      [15,6,5],
      [6,15,14],
      [15,5,10],
      [10,16,15],
      [17,7,6],
      [6,14,17],
      [9,13,18],
      [18,3,9],
      [3,18,19],
      [19,4,3],
      [7,17,8],
      [20,8,17],
      [20,0,8],
      [0,20,21],
      [19,10,4],
      [10,19,16],
      [0,21,1],
      [12,1,21],
      [19,18,16],
      [13,16,18],
      [12,21,20],
      [20,17,14],
      [13,15,16],
      [15,13,11],
      [11,12,20],
      [11,14,15],
      [14,11,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.971,-3.63],[1.154,-4.538]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.12,0.58],[7.02,8.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.37,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-37-amsterdam",
  name: "Eerste Weteringdwarsstraat 37 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 37 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
