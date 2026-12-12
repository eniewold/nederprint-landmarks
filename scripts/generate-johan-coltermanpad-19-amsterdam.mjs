// Johan Coltermanpad 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239323",
  origin: [115318.36,488171.48],
  groundHeight: 42.31,
  groundSamplePoints: [[-0.147,7.624],[1.265,7.651],[-1.559,7.598],[-0.167,8.674]],
  groundNapM: -0.68,
  parts: [
  {
    vertices: [
      [2.987,-6.193,-0.55],
      [-2.722,-6.306,-0.55],
      [-2.941,6.226,-0.55],
      [2.706,6.333,-0.55],
      [2.93,-3.678,-0.55],
      [-2.767,-3.774,-0.55],
      [-2.767,-3.774,8.777],
      [-2.767,-3.774,3.082],
      [2.93,-3.678,3.076],
      [2.93,-3.678,8.782],
      [2.706,6.333,8.924],
      [-2.941,6.226,8.919],
      [-2.722,-6.306,3.234],
      [2.987,-6.193,3.226],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [10,3,11],
      [7,5,1],
      [1,12,7],
      [13,1,0],
      [1,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.703,6.328],[-2.945,6.221]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.03,0.72],[4.18,5.82,0.65],[6.46,8.1,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.88,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-19-amsterdam",
  name: "Johan Coltermanpad 19",
  description: "De gevel aan de waterzijde is circa 5,65 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003859/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
