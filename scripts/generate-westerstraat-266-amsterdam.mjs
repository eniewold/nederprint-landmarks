// Westerstraat 266 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174905",
  origin: [120443.26,487902.35],
  groundHeight: 43.536,
  groundSamplePoints: [[1.68,-5.493],[0.319,-5.895],[3.042,-5.092],[1.977,-6.5]],
  groundNapM: 0.546,
  parts: [
  {
    vertices: [
      [1.339,5.391,-0.55],
      [4.02,-3.394,-0.55],
      [-1.426,-5.0,-0.55],
      [-4.056,3.613,-0.55],
      [1.069,4.651,-0.55],
      [1.318,-4.191,-0.55],
      [-1.393,4.152,-0.55],
      [-1.393,4.152,13.416],
      [-4.056,3.613,9.095],
      [1.069,4.651,9.501],
      [-1.426,-5.0,8.833],
      [1.339,5.391,8.741],
      [1.318,-4.191,13.411],
      [4.02,-3.394,8.994],
    ],
    faces: [
      [6,2,3],
      [4,0,1],
      [2,6,5],
      [5,4,1],
      [4,5,6],
      [3,8,6],
      [7,6,8],
      [6,7,9],
      [9,4,6],
      [10,3,2],
      [3,10,8],
      [11,0,4],
      [4,9,11],
      [10,2,5],
      [5,12,10],
      [0,11,1],
      [13,1,11],
      [13,5,1],
      [5,13,12],
      [8,12,7],
      [12,8,10],
      [9,7,13],
      [13,11,9],
      [12,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.425,-5.002],[4.021,-3.395]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.49,0.608],[4.57,6.39,0.58],[7.29,9.12,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.76,
    sill: true,
    ledge: 4.01,
    top: {"center":2.84,"width":4.6,"peak":13.4,"eave":9.61,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.055,3.612],[-1.425,-5.002]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.46,0.537],[4.54,6.34,0.537],[7.24,9.05,0.537]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-266-amsterdam",
  name: "Westerstraat 266 (Amsterdam)",
  description: "Westerstraat 266 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01979/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
