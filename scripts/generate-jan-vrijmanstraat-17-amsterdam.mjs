// Jan Vrijmanstraat 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156539",
  origin: [128645.36,484881.82],
  groundHeight: 44.892,
  groundSamplePoints: [[4.527,5.157],[5.552,4.259],[3.501,6.056],[5.219,5.947]],
  groundNapM: 1.902,
  parts: [
  {
    vertices: [
      [1.586,5.94,-0.55],
      [5.688,2.345,-0.55],
      [-1.585,-5.943,-0.55],
      [-5.695,-2.356,-0.55],
      [-0.307,3.784,-0.55],
      [-3.833,-0.234,-0.55],
      [1.586,5.94,9.056],
      [-0.307,3.784,9.116],
      [2.441,0.577,11.706],
      [2.441,0.577,9.079],
      [-0.307,3.784,9.415],
      [5.688,2.345,8.991],
      [-1.585,-5.943,9.222],
      [-5.695,-2.356,9.287],
      [-3.833,-0.234,9.501],
      [-3.833,-0.234,9.228],
      [-0.715,-3.135,9.18],
      [-0.715,-3.135,11.74],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [2,4,1],
      [4,2,5],
      [6,0,4],
      [4,7,6],
      [7,10,8],
      [8,9,7],
      [0,6,11],
      [11,1,0],
      [1,11,2],
      [12,2,11],
      [12,3,2],
      [3,12,13],
      [17,15,16],
      [15,17,14],
      [9,8,16],
      [17,16,8],
      [7,4,5],
      [15,14,10],
      [15,7,5],
      [7,15,10],
      [15,5,3],
      [3,13,15],
      [17,8,14],
      [10,14,8],
      [6,7,9],
      [15,13,16],
      [11,6,9],
      [12,16,13],
      [11,9,12],
      [16,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.688,2.345],[1.586,5.939]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.65,0.65],[6.66,8.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.97,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-17-amsterdam",
  name: "Jan Vrijmanstraat 17",
  description: "De gevel aan de waterzijde is circa 5,45 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02068/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
