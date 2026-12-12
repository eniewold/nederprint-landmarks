// Stettineiland 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247670",
  origin: [120376.91,489639.81],
  groundHeight: 43.786,
  groundSamplePoints: [[1.099,4.531],[-4.653,-0.267]],
  groundNapM: 0.796,
  parts: [
  {
    vertices: [
      [5.407,-2.713,-0.55],
      [1.732,-5.785,-0.55],
      [-5.402,2.732,-0.55],
      [-1.718,5.793,-0.55],
      [0.15,3.564,-0.55],
      [-3.604,0.585,-0.55],
      [-0.887,-2.658,-0.55],
      [2.791,0.41,-0.55],
      [0.15,3.564,8.862],
      [0.15,3.564,6.996],
      [-3.604,0.585,6.945],
      [-3.604,0.585,8.76],
      [-1.718,5.793,6.986],
      [-0.887,-2.658,12.539],
      [1.732,-5.785,8.814],
      [-5.402,2.732,6.936],
      [5.407,-2.713,8.816],
      [2.791,0.41,12.536],
    ],
    faces: [
      [3,5,2],
      [5,3,4],
      [7,0,1],
      [5,4,6],
      [6,7,1],
      [7,6,4],
      [10,11,9],
      [8,9,11],
      [3,12,4],
      [9,4,12],
      [14,6,1],
      [6,14,13],
      [2,15,3],
      [12,3,15],
      [14,1,0],
      [0,16,14],
      [9,8,17],
      [7,4,9],
      [9,17,7],
      [15,2,5],
      [5,10,15],
      [10,5,6],
      [10,13,11],
      [13,10,6],
      [7,17,16],
      [16,0,7],
      [9,12,10],
      [15,10,12],
      [17,8,13],
      [11,13,8],
      [13,14,17],
      [16,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.732,-5.787],[5.407,-2.715]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.26,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-26-amsterdam",
  name: "Stettineiland 26",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/04/24/TMX7316010203-000277/pano_0001_001307/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
