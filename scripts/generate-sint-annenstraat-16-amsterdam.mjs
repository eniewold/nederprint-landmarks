// Sint Annenstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179011",
  origin: [121601.28,487424.59],
  groundHeight: 44.229,
  groundSamplePoints: [[-2.849,-5.973],[-3.659,-5.6],[-2.038,-6.346],[-3.288,-6.926]],
  groundNapM: 1.239,
  parts: [
  {
    vertices: [
      [0.58,5.454,-0.55],
      [3.942,3.948,-0.55],
      [-0.662,-5.489,-0.55],
      [-3.905,-3.995,-0.55],
      [-2.155,-4.801,-0.55],
      [2.27,4.697,-0.55],
      [2.27,4.697,10.378],
      [0.58,5.454,7.297],
      [3.942,3.948,7.289],
      [-3.905,-3.995,7.153],
      [-2.155,-4.801,10.357],
      [-0.662,-5.489,7.587],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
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
    line: [[3.941,3.943],[0.579,5.45]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.5,0.72],[3.69,5.09,0.65],[6.1,7.5,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.14,
    sill: false,
    ledge: 3.02,
    top: {"center":1.84,"width":2.6,"peak":10.53,"eave":7.99,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.905,-4.0],[-0.663,-5.493]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.59,0.72],[3.78,5.28,0.65],[6.29,7.78,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-annenstraat-16-amsterdam",
  name: "Sint Annenstraat 16 (Amsterdam)",
  description: "Sint Annenstraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005008?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
