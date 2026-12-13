// Nieuwe Leliestraat 180 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168021",
  origin: [120331.71,487558.75],
  groundHeight: 43.272,
  groundSamplePoints: [[3.332,-9.415],[4.678,-8.965],[1.987,-9.865],[3.665,-10.411]],
  groundNapM: 0.282,
  parts: [
  {
    vertices: [
      [5.599,-7.244,-0.55],
      [0.219,-9.044,-0.55],
      [-5.579,7.179,-0.55],
      [-0.227,9.056,-0.55],
      [1.538,4.119,-0.55],
      [-3.937,2.584,-0.55],
      [-3.937,2.584,2.28],
      [1.538,4.119,11.48],
      [1.538,4.119,2.256],
      [-3.937,2.584,11.567],
      [0.219,-9.044,11.622],
      [-5.579,7.179,2.277],
      [-0.227,9.056,2.252],
      [5.599,-7.244,11.535],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [6,9,7],
      [7,8,6],
      [6,5,1],
      [6,10,9],
      [10,6,1],
      [11,2,5],
      [5,6,11],
      [3,12,4],
      [8,4,12],
      [2,11,12],
      [12,3,2],
      [13,1,0],
      [1,13,10],
      [8,7,13],
      [0,4,8],
      [8,13,0],
      [6,8,12],
      [12,11,6],
      [9,10,7],
      [13,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.214,-9.034],[5.595,-7.235]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.9,0.608],[5.09,7.62,0.608],[8.46,10.98,0.608]],
    depth: 0.41,
    arch: 0,
    crown: 11.51,
    sill: false,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-180-amsterdam",
  name: "Nieuwe Leliestraat 180 (Amsterdam)",
  description: "Nieuwe Leliestraat 180 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00115/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
