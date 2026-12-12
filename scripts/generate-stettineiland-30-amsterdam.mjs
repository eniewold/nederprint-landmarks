// Stettineiland 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247668",
  origin: [120384.3,489645.99],
  groundHeight: 43.804,
  groundSamplePoints: [[1.111,4.54],[-4.668,-0.293]],
  groundNapM: 0.814,
  parts: [
  {
    vertices: [
      [5.419,-2.704,-0.55],
      [1.71,-5.804,-0.55],
      [-5.415,2.704,-0.55],
      [-1.706,5.803,-0.55],
      [-1.358,5.389,-0.55],
      [-3.246,0.113,-0.55],
      [2.798,0.425,-0.55],
      [-0.91,-2.676,-0.55],
      [-1.706,5.803,6.967],
      [-5.415,2.704,6.925],
      [-3.246,0.113,9.261],
      [-3.246,0.113,6.857],
      [-0.91,-2.676,12.524],
      [1.71,-5.804,8.783],
      [5.419,-2.704,8.773],
      [2.798,0.425,12.515],
      [-1.358,5.389,6.708],
      [-2.425,4.559,6.667],
      [-2.425,4.559,6.945],
      [-2.51,4.098,6.936],
      [-1.358,5.389,6.956],
    ],
    faces: [
      [2,3,4],
      [1,6,0],
      [6,1,7],
      [4,5,2],
      [5,4,6],
      [6,7,5],
      [2,9,3],
      [8,3,9],
      [11,5,7],
      [11,12,10],
      [12,11,7],
      [11,2,5],
      [2,11,9],
      [13,7,1],
      [7,13,12],
      [14,1,0],
      [1,14,13],
      [6,15,14],
      [14,0,6],
      [4,16,6],
      [15,6,16],
      [18,19,17],
      [11,10,19],
      [18,17,16],
      [16,20,18],
      [3,8,16],
      [16,4,3],
      [20,16,8],
      [13,14,15],
      [15,12,13],
      [12,15,10],
      [19,10,15],
      [16,17,19],
      [16,19,15],
      [11,19,9],
      [20,8,18],
      [18,9,19],
      [9,18,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.711,-5.807],[5.42,-2.707]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.81,0.65],[6.82,8.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.22,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-30-amsterdam",
  name: "Stettineiland 30",
  description: "De gevel aan de waterzijde is circa 4,83 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/12/28/TMX7316010203-000529/pano_0000_000908/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
