// Prinseneiland 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176911",
  origin: [120961.62,488829.28],
  groundHeight: 44.339,
  groundSamplePoints: [[-0.285,-4.315],[-1.321,-4.244],[0.751,-4.387],[-0.357,-5.363]],
  groundNapM: 1.349,
  parts: [
  {
    vertices: [
      [1.879,-3.108,-0.55],
      [-2.264,-2.823,-0.55],
      [-1.931,3.092,-0.55],
      [2.34,2.772,-0.55],
      [0.217,2.93,-0.55],
      [-0.241,-2.963,-0.55],
      [-0.241,-2.963,7.191],
      [1.879,-3.108,4.031],
      [-2.264,-2.823,4.565],
      [2.34,2.772,4.131],
      [-1.931,3.092,4.502],
      [0.217,2.93,7.294],
    ],
    faces: [
      [4,3,0],
      [4,5,1],
      [1,2,4],
      [5,4,0],
      [7,5,0],
      [5,7,6],
      [8,1,5],
      [5,6,8],
      [3,9,7],
      [7,0,3],
      [10,2,1],
      [1,8,10],
      [4,11,9],
      [9,3,4],
      [2,10,4],
      [11,4,10],
      [6,7,9],
      [9,11,6],
      [11,10,8],
      [8,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.264,-2.826],[1.879,-3.111]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.56,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 5.2,
    sill: true,
    ledge: null,
    top: {"center":2.08,"width":3.07,"peak":7.59,"eave":5.05,"form":"tuit","depth":0.17},
  },
  {
    line: [[2.339,2.769],[-1.932,3.089]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.49,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-45-amsterdam",
  name: "Prinseneiland 45 (Amsterdam)",
  description: "Prinseneiland 45 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004579?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
