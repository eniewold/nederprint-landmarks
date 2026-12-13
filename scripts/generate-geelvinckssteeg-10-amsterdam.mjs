// Geelvinckssteeg 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175556",
  origin: [121236.21,486622.55],
  groundHeight: 43.656,
  groundSamplePoints: [[3.57,-0.818],[3.814,0.296],[3.326,-1.932],[4.596,-1.042]],
  groundNapM: 0.666,
  parts: [
  {
    vertices: [
      [1.765,-2.751,-0.55],
      [-2.728,-1.704,-0.55],
      [-1.785,2.763,-0.55],
      [2.741,1.704,-0.55],
      [2.279,-0.405,-0.55],
      [-2.225,0.681,-0.55],
      [-2.225,0.681,10.735],
      [-2.728,-1.704,7.657],
      [-1.785,2.763,8.035],
      [2.279,-0.405,10.698],
      [2.741,1.704,7.957],
      [1.765,-2.751,7.662],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [7,1,0],
      [0,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,8],
      [10,8,9],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.764,-2.757],[2.739,1.699]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.59,0.72],[5.67,7.96,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.6,
    sill: true,
    ledge: 5.11,
    top: {"center":2.28,"width":3.48,"peak":10.99,"eave":8.45,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geelvinckssteeg-10-amsterdam",
  name: "Geelvinckssteeg 10 (Amsterdam)",
  description: "Geelvinckssteeg 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/02/17/TMX7316010203-001646/pano_0001_000075/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
