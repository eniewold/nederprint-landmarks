// Zandhoek 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175609",
  origin: [121143.98,488978.49],
  groundHeight: 44.488,
  groundSamplePoints: [[6.46,0.241],[6.542,1.346],[6.378,-0.865],[7.507,0.163]],
  groundNapM: 1.498,
  parts: [
  {
    vertices: [
      [-5.321,1.751,-0.55],
      [5.277,2.556,-0.55],
      [4.949,-1.867,-0.55],
      [-4.98,-2.531,-0.55],
      [-5.139,-0.53,-0.55],
      [5.119,0.418,-0.55],
      [-5.321,1.751,9.453],
      [-5.139,-0.53,12.89],
      [-4.98,-2.531,9.591],
      [5.277,2.556,9.911],
      [4.949,-1.867,9.36],
      [5.119,0.418,13.081],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,9],
      [11,9,7],
      [8,11,7],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.949,-1.87],[5.278,2.552]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.71,2.95,0.72],[3.72,5.16,0.58],[6.46,7.89,0.58],[8.79,10.22,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.58,
    sill: true,
    ledge: 3.28,
    top: {"center":2.22,"width":3.35,"peak":13.76,"eave":10.43,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.32,1.747],[-4.979,-2.534]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.76,0.72],[4.84,6.85,0.58],[7.75,9.76,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandhoek-5-amsterdam",
  name: "Zandhoek 5 (Amsterdam)",
  description: "Zandhoek 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00578/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005549?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
