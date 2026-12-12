// Van Diemenstraat 420–422 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141804",
  origin: [120885.05,489295.9],
  groundHeight: 45.825,
  groundSamplePoints: [[-5.24,0.657],[-4.66,3.317],[-5.82,-2.003],[-6.266,0.881]],
  groundNapM: 2.835,
  parts: [
  {
    vertices: [
      [2.224,-6.405,-0.55],
      [0.931,-6.137,-0.55],
      [0.896,-6.235,-0.55],
      [-4.862,-4.995,-0.55],
      [-4.85,-4.936,-0.55],
      [-5.068,-4.891,-0.55],
      [-2.76,5.693,-0.55],
      [2.184,4.524,-0.55],
      [2.727,7.158,-0.55],
      [5.077,6.632,-0.55],
      [5.077,6.632,6.728],
      [2.727,7.158,6.724],
      [2.184,4.524,6.726],
      [-2.76,5.693,6.719],
      [-5.068,-4.891,6.725],
      [-4.85,-4.936,6.726],
      [2.224,-6.405,6.736],
      [-4.862,-4.995,6.726],
      [0.896,-6.235,6.734],
      [0.931,-6.137,6.734],
    ],
    faces: [
      [4,2,3],
      [4,5,6],
      [7,8,9],
      [7,0,1],
      [2,4,1],
      [4,6,7],
      [0,7,9],
      [1,4,7],
      [8,11,9],
      [10,9,11],
      [11,8,7],
      [7,12,11],
      [6,13,7],
      [12,7,13],
      [13,6,5],
      [5,14,13],
      [14,5,4],
      [4,15,14],
      [9,10,0],
      [16,0,10],
      [17,3,2],
      [2,18,17],
      [15,4,3],
      [3,17,15],
      [1,19,18],
      [18,2,1],
      [19,1,0],
      [0,16,19],
      [17,18,15],
      [13,14,15],
      [10,11,12],
      [19,16,12],
      [19,15,18],
      [12,13,15],
      [10,12,16],
      [12,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.761,5.69],[-5.081,-4.951]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.07,0.72],[4.26,6.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.68,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "van-diemenstraat-420422-amsterdam",
  name: "Van Diemenstraat 420–422",
  description: "De gevel aan de waterzijde is circa 10,89 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-16-05_00410/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
