// Stettineiland 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247651",
  origin: [120456.99,489705.81],
  groundHeight: 43.847,
  groundSamplePoints: [[-3.273,-4.699],[-4.283,-4.985]],
  groundNapM: 0.857,
  parts: [
  {
    vertices: [
      [-4.467,4.483,-0.55],
      [-1.407,6.944,-0.55],
      [5.694,-1.545,-0.55],
      [-1.144,-7.264,-0.55],
      [-3.931,2.587,-0.55],
      [0.252,4.96,-0.55],
      [-2.373,-2.92,-0.55],
      [3.082,1.576,-0.55],
      [5.694,-1.545,8.704],
      [3.082,1.576,12.434],
      [0.252,4.96,7.165],
      [0.252,4.96,8.547],
      [-2.551,2.715,6.84],
      [-2.551,2.715,8.549],
      [-1.407,6.944,7.003],
      [-4.467,4.483,6.648],
      [-1.144,-7.264,8.76],
      [-2.373,-2.92,12.524],
      [-3.931,2.587,6.689],
      [-3.931,2.587,7.877],
      [-2.603,2.811,6.835],
      [-2.603,2.811,8.454],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [6,2,3],
      [7,4,5],
      [4,7,6],
      [2,6,7],
      [7,9,8],
      [8,2,7],
      [10,11,9],
      [7,5,10],
      [10,9,7],
      [12,13,10],
      [11,10,13],
      [0,15,1],
      [14,1,15],
      [8,3,2],
      [3,8,16],
      [16,6,3],
      [6,16,17],
      [15,0,4],
      [4,18,15],
      [1,14,5],
      [10,5,14],
      [18,4,6],
      [18,17,19],
      [17,18,6],
      [20,21,12],
      [13,12,21],
      [18,19,20],
      [21,20,19],
      [21,19,13],
      [9,11,13],
      [17,13,19],
      [17,9,13],
      [14,15,20],
      [12,10,20],
      [18,20,15],
      [14,20,10],
      [16,8,17],
      [9,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.143,-7.268],[5.694,-1.549]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.77,0.65],[6.78,8.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.16,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-58-amsterdam",
  name: "Stettineiland 58",
  description: "De gevel aan de waterzijde is circa 8,91 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/06/21/TMX7316010203-000802/pano_0000_001038/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
