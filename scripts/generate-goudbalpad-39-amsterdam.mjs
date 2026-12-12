// Goudbalpad 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156953",
  origin: [121920.92,491332.67],
  groundHeight: 44.554,
  groundSamplePoints: [[-2.453,3.276],[-0.068,5.059],[-4.839,1.492],[-3.082,4.117]],
  groundNapM: 1.564,
  parts: [
  {
    vertices: [
      [3.127,5.776,-0.55],
      [6.42,1.408,-0.55],
      [-3.127,-5.741,-0.55],
      [-5.789,-2.22,-0.55],
      [-6.416,-1.356,-0.55],
      [-3.127,-5.741,9.01],
      [6.42,1.408,8.969],
      [-5.789,-2.22,9.074],
      [3.127,5.776,9.049],
      [-6.416,-1.356,9.089],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [6,2,1],
      [2,6,5],
      [5,3,2],
      [3,5,7],
      [4,9,8],
      [8,0,4],
      [7,4,3],
      [4,7,9],
      [0,8,6],
      [6,1,0],
      [7,5,6],
      [8,9,7],
      [7,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.126,5.761],[-6.416,-1.372]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.79,0.72],[3.98,5.67,0.65],[6.68,8.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.01,
    sill: false,
    ledge: 3.31,
  },
  {
    line: [[-6.416,-1.372],[-3.128,-5.756]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.78,0.65],[3.97,5.65,0.65],[6.66,8.34,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudbalpad-39-amsterdam",
  name: "Goudbalpad 39",
  description: "De gevel aan de waterzijde is circa 11,91 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02107/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
