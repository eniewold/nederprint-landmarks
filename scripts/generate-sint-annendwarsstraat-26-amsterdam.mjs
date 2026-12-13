// Sint Annendwarsstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171867",
  origin: [121616.7,487444.56],
  groundHeight: 42.867,
  groundSamplePoints: [[-1.597,-3.125],[-5.618,-1.158],[2.425,-5.092],[-2.058,-4.068]],
  groundNapM: -0.123,
  parts: [
  {
    vertices: [
      [-9.047,2.026,-0.55],
      [-7.538,5.764,-0.55],
      [8.809,-1.597,-0.55],
      [7.041,-5.842,-0.55],
      [-8.556,1.786,-0.55],
      [-6.892,5.474,-0.55],
      [-9.047,2.026,6.073],
      [-8.556,1.786,6.864],
      [-7.528,4.853,10.945],
      [-7.528,4.853,6.498],
      [-8.556,1.786,10.989],
      [-7.538,5.764,5.966],
      [7.041,-5.842,11.014],
      [8.809,-1.597,10.952],
      [-6.406,4.373,10.946],
      [-6.406,4.373,8.267],
      [-6.892,5.474,10.934],
      [-6.892,5.474,6.994],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,9,7],
      [7,10,8],
      [11,1,0],
      [0,6,11],
      [7,4,3],
      [7,12,10],
      [12,7,3],
      [2,13,3],
      [12,3,13],
      [9,8,15],
      [14,15,8],
      [16,17,15],
      [15,14,16],
      [1,11,5],
      [17,5,11],
      [17,16,13],
      [2,5,17],
      [17,13,2],
      [9,6,7],
      [9,15,17],
      [6,9,11],
      [9,17,11],
      [10,12,14],
      [14,8,10],
      [13,16,14],
      [13,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.04,-5.847],[8.809,-1.601]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.43,0.72],[4.62,6.95,0.65],[7.96,10.28,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.92,
    sill: false,
    ledge: 3.95,
  },
  {
    line: [[-9.047,2.022],[7.04,-5.847]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.44,0.669],[4.63,6.96,0.65],[7.97,10.31,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-annendwarsstraat-26-amsterdam",
  name: "Sint Annendwarsstraat 26 (Amsterdam)",
  description: "Sint Annendwarsstraat 26 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005007?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
