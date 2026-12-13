// Nicolaas Witsenstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180222",
  origin: [121540.42,485740.42],
  groundHeight: 43.854,
  groundSamplePoints: [[-0.402,-3.913],[3.111,-4.267],[-3.914,-3.558],[-0.507,-4.957]],
  groundNapM: 0.864,
  parts: [
  {
    vertices: [
      [-6.772,3.284,-0.55],
      [7.317,1.862,-0.55],
      [6.759,-3.276,-0.55],
      [-7.29,-1.858,-0.55],
      [-6.963,1.382,-0.55],
      [-2.901,-2.301,-0.55],
      [-6.772,3.284,14.209],
      [-6.963,1.382,11.687],
      [-6.963,1.382,14.203],
      [-2.901,-2.301,11.688],
      [-2.901,-2.301,14.283],
      [7.317,1.862,14.503],
      [6.759,-3.276,14.484],
      [-7.29,-1.858,11.628],
    ],
    faces: [
      [5,0,1],
      [1,2,5],
      [5,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [0,6,1],
      [11,1,6],
      [1,11,12],
      [12,2,1],
      [13,4,3],
      [4,13,7],
      [13,3,5],
      [5,9,13],
      [9,5,2],
      [9,12,10],
      [12,9,2],
      [9,7,13],
      [6,8,10],
      [12,11,10],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.759,-3.279],[7.316,1.86]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.98,0.562],[5.06,7.38,0.562],[8.28,10.59,0.562],[11.49,13.8,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.44,
    sill: true,
    ledge: 4.5,
  },
  {
    line: [[-7.291,-1.86],[6.759,-3.279]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,4.23,0.574],[5.31,7.7,0.574],[8.6,10.99,0.574]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.772,3.281],[-7.291,-1.86]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.23,0.561],[5.31,7.69,0.561],[8.59,10.97,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenstraat-18-amsterdam",
  name: "Nicolaas Witsenstraat 18 (Amsterdam)",
  description: "Nicolaas Witsenstraat 18 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00853/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
