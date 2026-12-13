// Koestraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178203",
  origin: [121744.99,487214.29],
  groundHeight: 43.707,
  groundSamplePoints: [[3.156,-1.803],[4.281,0.203],[2.03,-3.809],[4.071,-2.316]],
  groundNapM: 0.717,
  parts: [
  {
    vertices: [
      [-0.272,-5.154,-0.55],
      [-4.199,-2.826,-0.55],
      [0.211,5.105,-0.55],
      [4.23,2.87,-0.55],
      [2.175,4.012,-0.55],
      [-2.381,-3.904,-0.55],
      [4.23,2.87,11.777],
      [2.175,4.012,15.284],
      [-4.199,-2.826,11.876],
      [-2.381,-3.904,15.233],
      [-0.272,-5.154,11.577],
      [0.211,5.105,11.715],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.23,2.87],[0.21,5.105]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.37,0.72],[4.45,6.33,0.58],[7.23,9.1,0.58],[10.0,11.87,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.51,
    sill: true,
    ledge: 3.89,
    top: {"center":2.3,"width":3.52,"peak":15.19,"eave":12.36,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.199,-2.825],[-0.273,-5.154]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.42,0.72],[4.5,6.41,0.58],[7.31,9.22,0.58],[10.12,12.03,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "koestraat-36-amsterdam",
  name: "Koestraat 36 (Amsterdam)",
  description: "Koestraat 36 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004023?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
