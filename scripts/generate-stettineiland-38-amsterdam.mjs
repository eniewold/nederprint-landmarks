// Stettineiland 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247664",
  origin: [120400.07,489659.18],
  groundHeight: 42.659,
  groundSamplePoints: [[3.213,2.685],[1.301,4.973]],
  groundNapM: -0.331,
  parts: [
  {
    vertices: [
      [6.0,-2.752,-0.55],
      [1.636,-6.393,-0.55],
      [-6.01,2.753,-0.55],
      [-1.648,6.396,-0.55],
      [-0.076,4.516,-0.55],
      [-4.27,0.673,-0.55],
      [3.132,0.679,-0.55],
      [-1.231,-2.963,-0.55],
      [-0.076,4.516,10.4],
      [-0.076,4.516,7.971],
      [-4.27,0.673,7.963],
      [-4.27,0.673,10.635],
      [3.132,0.679,14.843],
      [-1.231,-2.963,14.845],
      [-6.01,2.753,8.179],
      [-1.648,6.396,8.166],
      [1.636,-6.393,10.777],
      [6.0,-2.752,10.773],
    ],
    faces: [
      [7,6,1],
      [6,0,1],
      [2,4,5],
      [4,2,3],
      [5,6,7],
      [6,5,4],
      [10,11,8],
      [8,9,10],
      [9,8,12],
      [6,4,9],
      [9,12,6],
      [10,5,7],
      [10,13,11],
      [13,10,7],
      [10,2,5],
      [2,10,14],
      [2,14,15],
      [15,3,2],
      [3,15,9],
      [9,4,3],
      [16,7,1],
      [7,16,13],
      [17,1,0],
      [1,17,16],
      [6,12,17],
      [17,0,6],
      [14,10,9],
      [9,15,14],
      [16,17,12],
      [12,13,16],
      [8,11,12],
      [13,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.637,-6.396],[6.001,-2.755]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.72],[3.81,5.39,0.65],[6.4,7.98,0.65],[8.99,10.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.21,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-38-amsterdam",
  name: "Stettineiland 38",
  description: "De gevel aan de waterzijde is circa 5,68 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/12/28/TMX7316010203-000529/pano_0000_000904/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
