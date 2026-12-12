// Erich Salomonstraat 74 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156836",
  origin: [128219.5,485675.01],
  groundHeight: 43.569,
  groundSamplePoints: [[5.156,7.65],[-7.068,-5.903]],
  groundNapM: 0.579,
  parts: [
  {
    vertices: [
      [3.286,7.492,-0.55],
      [7.2,4.049,-0.55],
      [-0.104,-3.975,-0.55],
      [-3.162,-7.502,-0.55],
      [-7.19,-4.014,-0.55],
      [-0.644,-4.598,-0.55],
      [-6.322,-4.776,-0.55],
      [7.2,4.049,11.804],
      [3.286,7.492,11.906],
      [-0.104,-3.975,11.905],
      [-7.19,-4.014,12.052],
      [-0.644,-4.598,11.913],
      [-0.644,-4.598,9.11],
      [-4.473,-1.396,12.012],
      [-4.473,-1.396,9.06],
      [-3.162,-7.502,9.307],
      [-6.322,-4.776,9.262],
      [-4.768,-1.715,12.016],
      [-4.768,-1.715,9.082],
      [-6.322,-4.776,12.029],
    ],
    faces: [
      [0,1,2],
      [6,5,3],
      [2,6,4],
      [4,0,2],
      [6,2,5],
      [0,8,7],
      [7,1,0],
      [1,7,2],
      [9,2,7],
      [8,0,4],
      [4,10,8],
      [2,9,12],
      [12,5,2],
      [11,12,9],
      [11,14,12],
      [14,11,13],
      [5,12,3],
      [15,3,12],
      [16,6,3],
      [3,15,16],
      [14,13,18],
      [17,18,13],
      [18,17,16],
      [19,16,17],
      [16,4,6],
      [16,19,10],
      [4,16,10],
      [12,14,18],
      [16,15,12],
      [12,18,16],
      [9,7,8],
      [13,11,9],
      [10,19,17],
      [13,9,8],
      [10,17,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.286,7.497],[-7.191,-4.01]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.79,0.72],[3.98,5.73,0.65],[6.74,8.48,0.65],[9.49,11.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.88,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "erich-salomonstraat-74-amsterdam",
  name: "Erich Salomonstraat 74",
  description: "De gevel aan de waterzijde is circa 15,56 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000012/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
