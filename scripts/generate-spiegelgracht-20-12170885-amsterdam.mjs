// Spiegelgracht 20 · pand 170885 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170885",
  origin: [120928.8,486154.6],
  groundHeight: 43.551,
  groundSamplePoints: [[5.288,-3.664],[6.111,-2.432],[4.466,-4.896],[6.162,-4.247]],
  groundNapM: 0.561,
  parts: [
  {
    vertices: [
      [5.809,-0.455,-0.55],
      [2.52,-5.384,-0.55],
      [-6.881,-0.266,-0.55],
      [-0.126,5.707,-0.55],
      [-5.733,0.749,-0.55],
      [-0.885,5.036,-0.55],
      [4.193,-2.878,-0.55],
      [2.52,-5.384,13.118],
      [4.193,-2.878,15.474],
      [-6.881,-0.266,12.636],
      [5.809,-0.455,13.374],
      [-0.126,5.707,12.8],
      [-0.885,5.036,13.531],
      [-5.733,0.749,13.784],
      [-5.733,0.749,13.072],
      [-5.012,0.601,13.983],
      [-2.04,1.678,15.926],
    ],
    faces: [
      [0,5,3],
      [5,0,6],
      [4,1,2],
      [5,6,4],
      [1,4,6],
      [6,8,7],
      [7,1,6],
      [9,2,1],
      [1,7,9],
      [3,11,0],
      [10,0,11],
      [5,12,11],
      [11,3,5],
      [2,9,4],
      [14,4,9],
      [13,14,9],
      [13,15,14],
      [0,10,6],
      [8,6,10],
      [4,14,5],
      [12,5,14],
      [7,8,16],
      [13,9,15],
      [7,16,15],
      [7,15,9],
      [10,11,12],
      [16,8,10],
      [10,12,16],
      [15,16,12],
      [12,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.521,-5.379],[5.81,-0.45]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.76,0.72],[4.84,7.0,0.58],[7.9,10.06,0.58],[10.96,13.11,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.75,
    sill: true,
    ledge: 4.28,
  },
  {
    line: [[5.81,-0.45],[-0.125,5.713]],
    margin: 0.68,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.61,0.58],[4.69,6.73,0.58],[7.63,9.67,0.58],[10.57,12.6,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "spiegelgracht-20-12170885-amsterdam",
  name: "Spiegelgracht 20 · pand 170885",
  description: "De gevel aan de waterzijde is circa 5,93 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00414/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
