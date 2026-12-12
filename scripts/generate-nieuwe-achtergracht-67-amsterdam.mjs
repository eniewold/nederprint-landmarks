// Nieuwe Achtergracht 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180461",
  origin: [122372.71,486214.2],
  groundHeight: 43.851,
  groundSamplePoints: [[1.995,-6.703],[0.586,-7.13],[3.404,-6.275],[2.3,-7.708]],
  groundNapM: 0.861,
  parts: [
  {
    vertices: [
      [-4.385,4.613,-0.55],
      [1.178,6.254,-0.55],
      [4.418,-4.553,-0.55],
      [-1.218,-6.263,-0.55],
      [1.178,6.254,16.06],
      [-4.385,4.613,16.035],
      [4.418,-4.553,15.145],
      [-1.218,-6.263,15.117],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.215,-6.266],[4.421,-4.556]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.9,0.65],[6.91,8.76,0.65],[9.77,11.62,0.65],[12.63,14.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.12,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-67-amsterdam",
  name: "Nieuwe Achtergracht 67",
  description: "De gevel aan de waterzijde is circa 5,89 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02349/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
