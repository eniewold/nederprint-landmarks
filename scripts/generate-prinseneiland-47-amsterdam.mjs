// Prinseneiland 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176915",
  origin: [120957.57,488829.53],
  groundHeight: 44.077,
  groundSamplePoints: [[0.309,4.328],[-0.645,4.4],[1.264,4.257],[0.388,5.375]],
  groundNapM: 1.087,
  parts: [
  {
    vertices: [
      [1.786,-3.073,-0.55],
      [-2.19,-2.8,-0.55],
      [-1.701,3.127,-0.55],
      [2.118,2.842,-0.55],
      [-0.237,-2.934,-0.55],
      [0.226,2.983,-0.55],
      [0.226,2.983,8.924],
      [-1.701,3.127,6.276],
      [2.118,2.842,6.21],
      [-2.19,-2.8,6.137],
      [-0.237,-2.934,8.821],
      [1.786,-3.073,5.921],
    ],
    faces: [
      [4,1,2],
      [4,3,0],
      [5,4,2],
      [3,4,5],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [9,2,1],
      [2,9,7],
      [9,1,4],
      [4,10,9],
      [3,8,11],
      [11,0,3],
      [11,4,0],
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
    line: [[2.118,2.839],[-1.701,3.125]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.2,0.72],[4.39,6.31,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 6.95,
    sill: false,
    ledge: 3.72,
    top: {"center":1.91,"width":2.75,"peak":9.34,"eave":6.8,"form":"tuit","depth":0.17},
  },
  {
    line: [[-2.19,-2.802],[1.786,-3.076]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.13,0.72],[4.32,6.17,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-47-amsterdam",
  name: "Prinseneiland 47 (Amsterdam)",
  description: "Prinseneiland 47 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_004002/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004579?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
