// Vlakkerweg 3–31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135985",
  origin: [121901.28,490806.71],
  groundHeight: 44.696,
  groundSamplePoints: [[7.465,9.17],[7.746,10.181],[2.894,10.438],[-1.677,11.707]],
  groundNapM: 1.706,
  parts: [
  {
    vertices: [
      [-11.682,-6.614,-0.55],
      [-6.611,11.67,-0.55],
      [11.672,6.595,-0.55],
      [6.602,-11.689,-0.55],
      [-6.611,11.67,11.082],
      [-11.682,-6.614,11.076],
      [11.672,6.595,11.064],
      [6.602,-11.689,11.058],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.675,6.6],[-6.609,11.675]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.57,0.72],[3.76,5.3,0.65],[6.31,7.84,0.65],[8.85,10.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.03,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-331-amsterdam",
  name: "Vlakkerweg 3–31",
  description: "De gevel aan de waterzijde is circa 18,98 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00729/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
