// Rapenburg 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170628",
  origin: [122353.33,487184.07],
  groundHeight: 43.586,
  groundSamplePoints: [[-4.94,-5.643],[-4.086,-6.395],[-5.795,-4.892],[-5.634,-6.432]],
  groundNapM: 0.596,
  parts: [
  {
    vertices: [
      [-2.34,-6.146,-0.55],
      [-5.758,-3.141,-0.55],
      [2.389,6.124,-0.55],
      [5.76,3.154,-0.55],
      [-5.758,-3.141,13.199],
      [-2.34,-6.146,13.221],
      [5.76,3.154,13.232],
      [2.389,6.124,13.21],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.758,-3.127],[-2.34,-6.132]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.11,0.72],[4.3,6.37,0.65],[7.38,9.45,0.65],[10.46,12.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.16,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-22-amsterdam",
  name: "Rapenburg 22",
  description: "De gevel aan de waterzijde is circa 4,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_04019/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
