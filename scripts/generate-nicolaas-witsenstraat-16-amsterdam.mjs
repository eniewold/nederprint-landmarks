// Nicolaas Witsenstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180225",
  origin: [121541.63,485745.25],
  groundHeight: 43.923,
  groundSamplePoints: [[7.656,-0.59],[7.758,0.655],[7.554,-1.835],[8.702,-0.676]],
  groundNapM: 0.933,
  parts: [
  {
    vertices: [
      [6.107,-2.968,-0.55],
      [-7.982,-1.546,-0.55],
      [-7.731,0.941,-0.55],
      [-4.513,0.616,-0.55],
      [-4.263,3.099,-0.55],
      [6.617,2.002,-0.55],
      [-4.513,0.616,14.132],
      [-7.731,0.941,14.062],
      [-4.263,3.099,14.118],
      [-7.982,-1.546,14.076],
      [6.107,-2.968,14.379],
      [6.617,2.002,14.352],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [8,4,3],
      [3,6,8],
      [9,1,0],
      [0,10,9],
      [7,2,1],
      [1,9,7],
      [5,11,0],
      [10,0,11],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.106,-2.97],[6.515,2.01]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.94,0.543],[5.02,7.3,0.543],[8.2,10.49,0.543],[11.39,13.67,0.543]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.31,
    sill: true,
    ledge: 4.46,
  },
  {
    line: [[-4.514,0.614],[-7.731,0.939]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.86,0.72],[4.94,7.16,0.58],[8.06,10.28,0.58],[11.18,13.4,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenstraat-16-amsterdam",
  name: "Nicolaas Witsenstraat 16 (Amsterdam)",
  description: "Nicolaas Witsenstraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00853/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
