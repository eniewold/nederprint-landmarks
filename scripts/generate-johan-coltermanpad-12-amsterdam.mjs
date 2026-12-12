// Johan Coltermanpad 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239330",
  origin: [115358.29,488172.23],
  groundHeight: 42.321,
  groundSamplePoints: [[-0.168,7.647],[-1.592,7.62],[1.256,7.673],[-0.188,8.697]],
  groundNapM: -0.669,
  parts: [
  {
    vertices: [
      [-2.759,-6.273,-0.55],
      [-2.988,6.248,-0.55],
      [2.709,6.355,-0.55],
      [2.896,-3.681,-0.55],
      [3.148,-3.675,-0.55],
      [3.176,-6.155,-0.55],
      [2.893,-3.511,-0.55],
      [-2.8,-3.994,-0.55],
      [3.148,-3.675,3.099],
      [2.896,-3.681,3.097],
      [3.176,-6.155,3.221],
      [-2.8,-3.994,3.077],
      [-2.759,-6.273,3.189],
      [-2.988,6.248,9.04],
      [-2.8,-3.994,8.945],
      [2.709,6.355,8.98],
      [2.893,-3.511,8.89],
      [2.893,-3.511,3.089],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [7,6,3],
      [0,3,5],
      [6,7,1],
      [3,9,4],
      [8,4,9],
      [4,8,5],
      [10,5,8],
      [11,7,0],
      [0,12,11],
      [11,1,7],
      [11,14,13],
      [1,11,13],
      [1,13,15],
      [15,2,1],
      [2,15,17],
      [17,6,2],
      [16,17,15],
      [12,0,5],
      [5,10,12],
      [16,11,17],
      [11,16,14],
      [6,17,3],
      [9,3,17],
      [15,13,16],
      [14,16,13],
      [10,8,9],
      [11,12,9],
      [9,17,11],
      [10,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.705,6.35],[-2.991,6.244]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.77,0.72],[3.96,5.63,0.65],[6.64,8.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.95,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-12-amsterdam",
  name: "Johan Coltermanpad 12",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003852/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
