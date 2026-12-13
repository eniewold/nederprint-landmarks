// Sint Annenstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179008",
  origin: [121589.9,487430.21],
  groundHeight: 43.843,
  groundSamplePoints: [[-2.685,-5.542],[-1.69,-6.001],[-3.68,-5.084],[-3.124,-6.496]],
  groundNapM: 0.853,
  parts: [
  {
    vertices: [
      [0.211,5.286,-0.55],
      [4.075,3.373,-0.55],
      [-0.129,-5.246,-0.55],
      [-4.11,-3.412,-0.55],
      [-1.661,-4.541,-0.55],
      [2.411,4.197,-0.55],
      [2.411,4.197,12.356],
      [0.211,5.286,8.49],
      [4.075,3.373,9.332],
      [-4.11,-3.412,8.108],
      [-1.661,-4.541,12.355],
      [-0.129,-5.246,9.61],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [4,1,2],
      [1,4,5],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.075,3.387],[0.21,5.299]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.08,0.72],[4.27,6.25,0.65],[7.26,9.25,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.89,
    sill: false,
    ledge: 3.6,
    top: {"center":2.16,"width":3.23,"peak":12.28,"eave":9.74,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.11,-3.399],[-0.13,-5.233]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.96,0.72],[4.15,6.02,0.65],[7.03,8.89,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-annenstraat-10-amsterdam",
  name: "Sint Annenstraat 10 (Amsterdam)",
  description: "Sint Annenstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005008?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
