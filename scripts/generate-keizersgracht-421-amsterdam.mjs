// Keizersgracht 421 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172276",
  origin: [120829.38,486671.12],
  groundHeight: 44.1,
  groundSamplePoints: [[-4.033,-4.555],[-3.26,-5.266],[-4.805,-3.844],[-4.744,-5.327]],
  groundNapM: 1.11,
  parts: [
  {
    vertices: [
      [-4.663,-2.155,-0.55],
      [2.691,5.651,-0.55],
      [4.178,3.028,-0.55],
      [3.501,2.293,-0.55],
      [3.015,2.741,-0.55],
      [2.235,1.894,-0.55],
      [3.617,0.62,-0.55],
      [-1.573,-5.0,-0.55],
      [3.713,2.524,-0.55],
      [1.38,4.259,-0.55],
      [-1.573,-5.0,13.353],
      [3.617,0.62,13.233],
      [2.235,1.894,13.291],
      [-4.663,-2.155,13.483],
      [3.015,2.741,13.273],
      [3.501,2.293,13.253],
      [3.713,2.524,11.023],
      [4.178,3.028,10.33],
      [2.691,5.651,9.587],
      [1.38,4.259,13.342],
      [1.38,4.259,11.519],
      [3.713,2.524,13.248],
    ],
    faces: [
      [8,3,4],
      [5,6,7],
      [5,0,9],
      [4,1,2],
      [2,8,4],
      [0,5,7],
      [1,4,9],
      [4,5,9],
      [6,11,7],
      [10,7,11],
      [5,12,11],
      [11,6,5],
      [10,0,7],
      [0,10,13],
      [15,4,3],
      [4,15,14],
      [4,14,5],
      [12,5,14],
      [2,17,8],
      [16,8,17],
      [1,18,2],
      [17,2,18],
      [20,9,0],
      [20,13,19],
      [13,20,0],
      [18,1,9],
      [9,20,18],
      [16,21,15],
      [3,8,16],
      [16,15,3],
      [20,19,21],
      [21,16,20],
      [14,15,21],
      [10,11,12],
      [19,13,12],
      [14,21,19],
      [10,12,13],
      [12,14,19],
      [17,18,20],
      [20,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.663,-2.139],[-1.573,-4.985]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.15,0.72],[4.34,6.45,0.65],[7.46,9.58,0.65],[10.59,12.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.34,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-421-amsterdam",
  name: "Keizersgracht 421",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track03_Sphere_00180/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
