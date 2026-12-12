// Cissy van Marxveldtstraat 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138769",
  origin: [115685.73,488178.03],
  groundHeight: 42.182,
  groundSamplePoints: [[-0.552,4.88],[-2.579,4.839],[1.476,4.92],[-0.572,5.929]],
  groundNapM: -0.808,
  parts: [
  {
    vertices: [
      [-4.583,3.448,-0.55],
      [3.528,3.61,-0.55],
      [3.692,-4.619,-0.55],
      [-0.425,-4.7,-0.55],
      [-0.485,-1.701,-0.55],
      [-4.484,-1.779,-0.55],
      [3.63,-1.528,-0.55],
      [-4.487,-1.572,-0.55],
      [-0.485,-1.701,2.988],
      [-0.425,-4.7,3.081],
      [3.692,-4.619,3.024],
      [-4.487,-1.572,3.037],
      [-4.484,-1.779,3.043],
      [3.528,3.61,5.711],
      [-4.583,3.448,5.722],
      [-4.487,-1.572,5.669],
      [3.63,-1.528,2.928],
      [3.63,-1.528,5.657],
    ],
    faces: [
      [4,2,3],
      [4,5,7],
      [4,0,1],
      [2,4,6],
      [0,4,7],
      [6,4,1],
      [8,4,3],
      [3,9,8],
      [10,3,2],
      [3,10,9],
      [11,7,5],
      [5,12,11],
      [0,14,13],
      [13,1,0],
      [8,5,4],
      [5,8,12],
      [11,0,7],
      [11,15,14],
      [0,11,14],
      [6,16,2],
      [10,2,16],
      [1,13,16],
      [16,6,1],
      [17,16,13],
      [17,11,16],
      [11,17,15],
      [9,10,8],
      [11,12,8],
      [16,8,10],
      [16,11,8],
      [13,14,15],
      [15,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.531,3.611],[-4.58,3.449]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.56,0.72],[3.75,5.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.67,
    sill: false,
    ledge: 3.08,
  },
  {
    line: [[-4.58,3.449],[-4.481,-1.778]],
    margin: 0.42,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.54,0.65],[3.73,5.0,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cissy-van-marxveldtstraat-17-amsterdam",
  name: "Cissy van Marxveldtstraat 17",
  description: "De gevel aan de waterzijde is circa 8,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/09/TMX7316010203-000831/pano_0000_005138/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
