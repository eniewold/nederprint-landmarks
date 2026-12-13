// Willemsstraat 153 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172689",
  origin: [120611.76,488211.49],
  groundHeight: 43.335,
  groundSamplePoints: [[3.938,0.932],[4.242,-0.351],[3.634,2.214],[4.959,1.174]],
  groundNapM: 0.345,
  parts: [
  {
    vertices: [
      [-3.239,1.948,-0.55],
      [2.016,3.196,-0.55],
      [3.232,-1.933,-0.55],
      [-2.023,-3.179,-0.55],
      [2.142,-2.192,-0.55],
      [0.667,-2.541,-0.55],
      [-0.548,2.586,-0.55],
      [0.916,2.934,-0.55],
      [-0.548,2.586,11.743],
      [-3.239,1.948,7.826],
      [3.232,-1.933,9.607],
      [2.016,3.196,9.576],
      [-2.023,-3.179,7.871],
      [0.667,-2.541,11.789],
      [2.142,-2.192,9.693],
      [0.916,2.934,9.663],
    ],
    faces: [
      [0,5,3],
      [5,0,6],
      [4,7,1],
      [1,2,4],
      [7,5,6],
      [5,7,4],
      [0,9,6],
      [8,6,9],
      [1,11,2],
      [10,2,11],
      [9,0,3],
      [3,12,9],
      [14,5,4],
      [5,14,13],
      [12,3,5],
      [5,13,12],
      [6,8,15],
      [15,7,6],
      [7,15,11],
      [11,1,7],
      [10,4,2],
      [4,10,14],
      [9,13,8],
      [13,9,12],
      [13,14,8],
      [15,8,14],
      [11,15,14],
      [14,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.232,-1.944],[2.016,3.184]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.42,0.572],[4.5,6.27,0.572],[7.17,8.94,0.572]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.58,
    sill: true,
    ledge: 3.94,
  },
  {
    line: [[-3.239,1.938],[-2.024,-3.19]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.57,0.572],[5.65,7.9,0.572]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-153-amsterdam",
  name: "Willemsstraat 153 (Amsterdam)",
  description: "Willemsstraat 153 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
