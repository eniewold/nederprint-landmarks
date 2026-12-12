// Marnixstraat 243 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173520",
  origin: [120305.44,487680.24],
  groundHeight: 43.787,
  groundSamplePoints: [[6.857,-2.721],[7.327,-1.519],[6.387,-3.922],[7.835,-3.103]],
  groundNapM: 0.797,
  parts: [
  {
    vertices: [
      [4.664,-4.642,-0.55],
      [-6.543,-0.187,-0.55],
      [-4.662,4.617,-0.55],
      [6.543,0.164,-0.55],
      [2.786,1.657,-0.55],
      [1.002,-3.187,-0.55],
      [-5.488,2.507,-0.55],
      [-5.488,2.507,15.713],
      [-6.543,-0.187,13.216],
      [4.664,-4.642,12.51],
      [6.543,0.164,12.592],
      [1.002,-3.187,12.455],
      [1.002,-3.187,13.228],
      [1.762,-0.431,12.496],
      [1.762,-0.431,15.68],
      [-4.662,4.617,13.821],
      [2.786,1.657,13.744],
      [2.786,1.657,12.535],
    ],
    faces: [
      [5,3,0],
      [6,5,1],
      [6,2,4],
      [3,5,4],
      [5,6,4],
      [8,6,1],
      [6,8,7],
      [3,10,9],
      [9,0,3],
      [11,5,0],
      [0,9,11],
      [13,14,12],
      [12,11,13],
      [11,1,5],
      [11,12,8],
      [1,11,8],
      [15,2,6],
      [6,7,15],
      [2,15,17],
      [17,4,2],
      [16,17,15],
      [4,17,3],
      [10,3,17],
      [17,16,13],
      [14,13,16],
      [14,7,8],
      [8,12,14],
      [9,10,13],
      [13,11,9],
      [17,13,10],
      [15,7,14],
      [14,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.66,-4.632],[6.539,0.174]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.94,0.72],[4.13,6.03,0.65],[7.04,8.93,0.65],[9.94,11.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.48,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-243-amsterdam",
  name: "Marnixstraat 243",
  description: "De gevel aan de waterzijde is circa 5,16 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00028/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
