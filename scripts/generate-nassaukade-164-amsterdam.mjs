// Nassaukade 164 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159530",
  origin: [120062.5,487123.55],
  groundHeight: 43.465,
  groundSamplePoints: [[8.829,2.985],[8.41,4.604],[9.248,1.367],[9.845,3.248]],
  groundNapM: 0.475,
  parts: [
  {
    vertices: [
      [6.684,5.883,-0.55],
      [8.361,-0.592,-0.55],
      [-2.899,-5.023,-0.55],
      [-6.225,-6.351,-0.55],
      [-8.574,-0.47,-0.55],
      [-4.867,1.009,-0.55],
      [-5.308,2.718,-0.55],
      [8.361,-0.592,14.64],
      [6.684,5.883,14.416],
      [-5.308,2.718,14.271],
      [-4.867,1.009,14.33],
      [-6.225,-6.351,14.519],
      [-2.899,-5.023,14.546],
      [-8.574,-0.47,14.299],
    ],
    faces: [
      [5,1,2],
      [2,3,4],
      [5,6,0],
      [2,4,5],
      [1,5,0],
      [0,8,1],
      [7,1,8],
      [6,9,0],
      [8,0,9],
      [9,6,5],
      [5,10,9],
      [11,3,2],
      [2,12,11],
      [13,4,3],
      [3,11,13],
      [4,13,5],
      [10,5,13],
      [12,2,1],
      [1,7,12],
      [13,11,12],
      [8,9,10],
      [12,7,10],
      [10,13,12],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.36,-0.59],[6.684,5.884]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.66,3.56,0.72],[4.89,7.27,0.65],[8.28,10.66,0.65],[11.59,13.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.41,
    sill: false,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-164-amsterdam",
  name: "Nassaukade 164",
  description: "De gevel aan de waterzijde is circa 6,69 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00565/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
