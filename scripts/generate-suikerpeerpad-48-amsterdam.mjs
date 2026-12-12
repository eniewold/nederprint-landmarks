// Suikerpeerpad 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012114991",
  origin: [121910.56,491302.73],
  groundHeight: 44.402,
  groundSamplePoints: [[-5.494,1.534],[-4.95,3.513],[-6.039,-0.445],[-4.482,1.255]],
  groundNapM: 1.412,
  parts: [
  {
    vertices: [
      [2.045,-4.786,-0.55],
      [-4.27,-3.045,-0.55],
      [-2.886,1.977,-0.55],
      [-2.683,1.921,-0.55],
      [-2.017,4.35,-0.55],
      [-2.22,4.406,-0.55],
      [-2.091,4.871,-0.55],
      [4.226,3.132,-0.55],
      [4.226,3.132,9.031],
      [-2.091,4.871,9.169],
      [-2.22,4.406,9.171],
      [-2.017,4.35,9.167],
      [-2.683,1.921,9.182],
      [-2.886,1.977,9.187],
      [-4.27,-3.045,9.218],
      [2.045,-4.786,9.08],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [3,7,0],
      [1,3,0],
      [7,4,6],
      [7,3,4],
      [6,9,8],
      [8,7,6],
      [9,6,5],
      [5,10,9],
      [11,5,4],
      [5,11,10],
      [11,4,3],
      [3,12,11],
      [2,13,12],
      [12,3,2],
      [15,1,0],
      [1,15,14],
      [13,2,1],
      [1,14,13],
      [7,8,0],
      [15,0,8],
      [13,14,12],
      [9,10,11],
      [15,8,12],
      [15,12,14],
      [9,11,8],
      [11,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.091,4.855],[-4.27,-3.061]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.75,0.65],[6.76,8.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.13,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "suikerpeerpad-48-amsterdam",
  name: "Suikerpeerpad 48",
  description: "De gevel aan de waterzijde is circa 8,21 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02116/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
