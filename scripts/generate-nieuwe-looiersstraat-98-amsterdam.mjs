// Nieuwe Looiersstraat 98 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178253",
  origin: [121407.09,485959.06],
  groundHeight: 43.788,
  groundSamplePoints: [[0.987,5.091],[2.244,4.849],[-0.269,5.334],[1.186,6.122]],
  groundNapM: 0.798,
  parts: [
  {
    vertices: [
      [-1.782,4.265,-0.55],
      [3.245,3.295,-0.55],
      [1.79,-4.237,-0.55],
      [-3.237,-3.267,-0.55],
      [3.245,3.295,11.524],
      [-1.782,4.265,11.552],
      [1.79,-4.237,11.401],
      [-3.237,-3.267,11.428],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.245,3.281],[-1.782,4.251]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.69,0.557],[3.88,5.53,0.557],[6.54,8.19,0.557],[9.2,10.85,0.557]],
    depth: 0.41,
    arch: 0,
    crown: 11.49,
    sill: false,
    ledge: 3.21,
  },
  {
    line: [[-3.236,-3.281],[1.791,-4.251]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.557],[3.85,5.47,0.557],[6.48,8.1,0.557],[9.11,10.73,0.557]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-looiersstraat-98-amsterdam",
  name: "Nieuwe Looiersstraat 98 (Amsterdam)",
  description: "Nieuwe Looiersstraat 98 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00901/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003914?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
