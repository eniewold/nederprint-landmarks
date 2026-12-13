// Bethaniënstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178388",
  origin: [121677.69,487229.67],
  groundHeight: 43.52,
  groundSamplePoints: [[-3.155,-5.85],[-3.907,-5.437],[-2.402,-6.262],[-3.66,-6.77]],
  groundNapM: 0.53,
  parts: [
  {
    vertices: [
      [-1.001,-5.491,-0.55],
      [-4.011,-3.842,-0.55],
      [1.011,5.492,-0.55],
      [4.011,3.824,-0.55],
      [3.393,2.675,-0.55],
      [0.399,4.353,-0.55],
      [-2.461,-4.691,-0.55],
      [-4.011,-3.842,10.4],
      [-2.461,-4.691,12.289],
      [1.011,5.492,2.757],
      [0.399,4.353,2.836],
      [1.83,3.551,12.322],
      [1.83,3.551,2.852],
      [0.399,4.353,10.569],
      [4.011,3.824,2.79],
      [-1.001,-5.491,10.519],
      [3.393,2.675,2.87],
      [3.393,2.675,10.418],
    ],
    faces: [
      [4,0,6],
      [6,1,5],
      [5,2,3],
      [5,4,6],
      [4,5,3],
      [7,1,6],
      [6,8,7],
      [9,2,5],
      [5,10,9],
      [10,13,12],
      [11,12,13],
      [2,9,3],
      [14,3,9],
      [10,5,1],
      [10,7,13],
      [7,10,1],
      [16,17,15],
      [0,4,16],
      [16,15,0],
      [15,6,0],
      [6,15,8],
      [3,14,4],
      [16,4,14],
      [12,11,17],
      [17,16,12],
      [8,11,7],
      [13,7,11],
      [9,10,12],
      [16,14,12],
      [9,12,14],
      [8,15,17],
      [17,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.011,-3.841],[-1.001,-5.491]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.57,0.72],[3.76,5.3,0.65],[6.31,7.84,0.65],[8.85,10.39,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.03,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-7-amsterdam",
  name: "Bethaniënstraat 7 (Amsterdam)",
  description: "Bethaniënstraat 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000186/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
