// Nieuwe Leliestraat 105–109 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169909",
  origin: [120469.91,487583.1],
  groundHeight: 43.554,
  groundSamplePoints: [[-2.735,7.259],[-5.984,6.067],[0.515,8.451],[-3.096,8.245]],
  groundNapM: 0.564,
  parts: [
  {
    vertices: [
      [8.414,-2.476,-0.55],
      [-4.697,-7.358,-0.55],
      [-8.765,3.598,-0.55],
      [4.234,8.366,-0.55],
      [-5.341,-5.624,-0.55],
      [-8.066,1.714,-0.55],
      [4.951,6.504,-0.55],
      [7.793,-0.864,-0.55],
      [4.951,6.504,13.059],
      [4.234,8.366,9.534],
      [-8.765,3.598,9.499],
      [-8.066,1.714,13.048],
      [7.793,-0.864,13.067],
      [7.793,-0.864,10.441],
      [-5.341,-5.624,13.056],
      [-5.341,-5.624,10.541],
      [-4.697,-7.358,10.452],
      [8.414,-2.476,10.358],
    ],
    faces: [
      [3,5,2],
      [5,3,6],
      [1,7,0],
      [7,1,4],
      [5,6,4],
      [7,4,6],
      [3,9,6],
      [8,6,9],
      [10,2,5],
      [5,11,10],
      [2,10,3],
      [9,3,10],
      [6,8,13],
      [13,7,6],
      [12,13,8],
      [12,15,13],
      [15,12,14],
      [16,4,1],
      [4,16,15],
      [15,5,4],
      [15,14,11],
      [5,15,11],
      [17,1,0],
      [1,17,16],
      [7,13,17],
      [17,0,7],
      [11,8,9],
      [9,10,11],
      [12,8,14],
      [11,14,8],
      [15,16,13],
      [17,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.23,8.376],[-8.769,3.607]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.25,0.638],[4.44,6.59,0.638],[7.6,9.74,0.638]],
    depth: 0.41,
    arch: 0,
    crown: 10.38,
    sill: false,
    ledge: 3.77,
  },
  {
    line: [[-4.697,-7.358],[8.414,-2.476]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.24,0.642],[4.43,6.57,0.642],[7.58,9.72,0.642]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-105109-amsterdam",
  name: "Nieuwe Leliestraat 105–109 (Amsterdam)",
  description: "Nieuwe Leliestraat 105–109 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00087/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
