// Marinierskade 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169347",
  origin: [123348.89,487502.68],
  groundHeight: 44.121,
  groundSamplePoints: [[1.731,6.647],[3.758,6.143],[-0.297,7.15],[1.984,7.666]],
  groundNapM: 1.131,
  parts: [
  {
    vertices: [
      [2.66,-6.339,-0.55],
      [-5.452,-4.211,-0.55],
      [-2.65,6.354,-0.55],
      [5.079,4.326,-0.55],
      [5.106,4.432,-0.55],
      [5.46,4.339,-0.55],
      [5.079,4.326,14.284],
      [-2.65,6.354,14.243],
      [5.106,4.432,14.284],
      [-5.452,-4.211,14.276],
      [2.66,-6.339,14.32],
      [5.46,4.339,14.286],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [8,4,3],
      [3,6,8],
      [9,1,0],
      [0,10,9],
      [7,2,1],
      [1,9,7],
      [5,11,0],
      [10,0,11],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.46,4.329],[-2.65,6.344]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.54,0.65],[6.55,8.22,0.65],[9.23,10.89,0.65],[11.9,13.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.21,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "marinierskade-4-amsterdam",
  name: "Marinierskade 4",
  description: "De gevel aan de waterzijde is circa 8,36 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01763/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
