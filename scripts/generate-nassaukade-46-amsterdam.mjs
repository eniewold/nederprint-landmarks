// Nassaukade 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165450",
  origin: [120401.45,488399.4],
  groundHeight: 44.46,
  groundSamplePoints: [[6.927,-6.922],[5.855,-7.989],[8.0,-5.854],[7.668,-7.666]],
  groundNapM: 1.47,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 20 m².",
  parts: [
  {
    vertices: [
      [3.829,-8.099,-0.55],
      [-5.501,1.351,-0.55],
      [-1.218,5.339,-0.55],
      [8.119,-3.829,-0.55],
      [-1.218,5.339,14.618],
      [-5.501,1.351,14.661],
      [8.119,-3.829,14.978],
      [3.829,-8.099,15.028],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,4],
      [4,2,1],
      [2,4,3],
      [6,3,4],
      [6,0,3],
      [0,6,7],
      [5,1,0],
      [0,7,5],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.83,-8.1],[8.12,-3.83]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.12,0.72],[5.2,7.64,0.58],[8.54,10.97,0.58],[11.87,14.3,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.94,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-46-amsterdam",
  name: "Nassaukade 46",
  description: "De gevel aan de waterzijde is circa 6,05 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01296/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
