// Stettineiland 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247633",
  origin: [120379.48,489670.25],
  groundHeight: 42.785,
  groundSamplePoints: [[3.219,2.692],[-3.217,-2.691]],
  groundNapM: -0.205,
  parts: [
  {
    vertices: [
      [-5.868,2.602,-0.55],
      [-1.504,6.251,-0.55],
      [5.866,-2.591,-0.55],
      [1.509,-6.251,-0.55],
      [4.036,-0.396,-0.55],
      [-0.385,-3.979,-0.55],
      [-3.348,-0.423,-0.55],
      [1.017,3.227,-0.55],
      [-5.868,2.602,11.142],
      [-3.348,-0.423,14.727],
      [4.036,-0.396,10.496],
      [4.036,-0.396,7.881],
      [1.017,3.227,14.729],
      [-0.385,-3.979,10.572],
      [-0.385,-3.979,7.861],
      [-1.504,6.251,11.143],
      [1.509,-6.251,7.85],
      [5.866,-2.591,7.869],
    ],
    faces: [
      [7,0,1],
      [5,7,4],
      [4,2,3],
      [7,5,6],
      [0,7,6],
      [5,4,3],
      [8,0,6],
      [6,9,8],
      [7,12,11],
      [11,4,7],
      [10,11,12],
      [10,14,11],
      [14,10,13],
      [0,8,1],
      [15,1,8],
      [1,15,7],
      [12,7,15],
      [16,3,2],
      [2,17,16],
      [4,11,17],
      [17,2,4],
      [16,5,3],
      [5,16,14],
      [14,6,5],
      [14,13,9],
      [6,14,9],
      [8,9,12],
      [12,15,8],
      [17,11,16],
      [14,16,11],
      [10,12,13],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.503,6.249],[-5.868,2.599]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.58,0.65],[6.59,8.26,0.65],[9.27,10.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.59,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-33-amsterdam",
  name: "Stettineiland 33",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00929/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
