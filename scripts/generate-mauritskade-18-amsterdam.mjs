// Mauritskade 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012150944",
  origin: [122680.67,485990.57],
  groundHeight: 43.767,
  groundSamplePoints: [[-0.798,7.265],[-4.352,6.874],[2.755,7.657],[-0.913,8.309]],
  groundNapM: 0.777,
  parts: [
  {
    vertices: [
      [-7.759,5.141,-0.55],
      [6.453,6.705,-0.55],
      [7.756,-5.142,-0.55],
      [-6.456,-6.705,-0.55],
      [6.453,6.705,15.484],
      [-7.759,5.141,15.473],
      [7.756,-5.142,15.617],
      [-6.456,-6.705,15.606],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.456,6.706],[-7.757,5.141]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,3.2,0.72],[4.39,6.31,0.65],[7.32,9.23,0.65],[10.24,12.16,0.65],[13.17,15.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.44,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-18-amsterdam",
  name: "Mauritskade 18",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-20_10-43-25_01974/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
