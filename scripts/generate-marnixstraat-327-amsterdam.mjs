// Marnixstraat 327 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169777",
  origin: [120202.11,487344.5],
  groundHeight: 43.181,
  groundSamplePoints: [[7.73,-1.469],[7.426,-3.069],[8.035,0.132]],
  groundNapM: 0.191,
  parts: [
  {
    vertices: [
      [-5.798,4.409,-0.55],
      [7.014,1.973,-0.55],
      [5.797,-4.432,-0.55],
      [-7.017,-1.997,-0.55],
      [-6.516,0.636,-0.55],
      [6.516,2.067,-0.55],
      [5.185,-4.314,-0.55],
      [-4.679,-2.442,-0.55],
      [5.185,-4.314,18.202],
      [5.185,-4.314,16.856],
      [6.516,2.067,16.688],
      [6.516,2.067,18.057],
      [5.797,-4.432,15.934],
      [-3.32,-1.579,19.093],
      [-3.32,-1.579,18.215],
      [-6.516,0.636,18.194],
      [-6.516,0.636,19.05],
      [-4.679,-2.442,19.154],
      [-4.679,-2.442,18.244],
      [7.014,1.973,15.937],
      [-7.017,-1.997,19.175],
      [-5.798,4.409,18.108],
    ],
    faces: [
      [7,0,5],
      [5,1,2],
      [4,7,3],
      [0,7,4],
      [5,2,6],
      [7,5,6],
      [10,11,9],
      [8,9,11],
      [12,6,2],
      [6,12,9],
      [15,16,14],
      [13,14,16],
      [13,18,14],
      [18,13,17],
      [1,19,12],
      [12,2,1],
      [15,4,3],
      [15,20,16],
      [20,15,3],
      [5,10,19],
      [19,1,5],
      [0,21,10],
      [10,5,0],
      [11,10,21],
      [9,7,6],
      [9,8,18],
      [7,9,18],
      [18,3,7],
      [18,17,20],
      [3,18,20],
      [21,0,4],
      [4,15,21],
      [9,12,19],
      [19,10,9],
      [13,16,17],
      [20,17,16],
      [8,11,14],
      [14,18,8],
      [21,15,14],
      [21,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.795,-4.418],[7.013,1.985]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.66,0.72],[4.74,6.89,0.58],[7.79,9.94,0.58],[10.84,12.99,0.58],[13.89,16.05,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.69,
    sill: true,
    ledge: 4.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-327-amsterdam",
  name: "Marnixstraat 327",
  description: "De gevel aan de waterzijde is circa 6,52 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000501/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
