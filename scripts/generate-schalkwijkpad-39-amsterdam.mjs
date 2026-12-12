// Schalkwijkpad 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129885",
  origin: [127252.4,478539.91],
  groundHeight: 41.636,
  groundSamplePoints: [[0.351,6.587],[-0.772,6.647],[1.475,6.527],[0.407,7.636]],
  groundNapM: -1.354,
  parts: [
  {
    vertices: [
      [-1.967,5.36,-0.55],
      [2.527,5.119,-0.55],
      [1.97,-5.347,-0.55],
      [-2.525,-5.113,-0.55],
      [-2.465,-3.997,-0.55],
      [2.058,-3.701,-0.55],
      [-1.967,5.36,11.397],
      [-2.465,-3.997,8.553],
      [-2.465,-3.997,11.386],
      [1.615,-3.646,8.56],
      [1.615,-3.646,11.372],
      [-2.525,-5.113,8.445],
      [2.527,5.119,11.381],
      [1.97,-5.347,8.392],
      [2.058,-3.701,8.552],
      [2.058,-3.701,11.37],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,12],
      [12,1,0],
      [13,3,2],
      [3,13,11],
      [15,9,14],
      [9,15,10],
      [1,12,14],
      [14,5,1],
      [15,14,12],
      [5,14,13],
      [13,2,5],
      [6,8,10],
      [15,12,10],
      [6,10,12],
      [7,11,9],
      [14,9,13],
      [13,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.526,5.119],[-1.968,5.359]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.48,3.52,0.72],[4.48,6.95,0.65],[7.96,10.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.34,
    sill: false,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "schalkwijkpad-39-amsterdam",
  name: "Schalkwijkpad 39",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00535/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
