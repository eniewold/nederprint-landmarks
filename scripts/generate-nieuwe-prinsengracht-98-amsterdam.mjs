// Nieuwe Prinsengracht 98 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181266",
  origin: [122471.65,486319.3],
  groundHeight: 43.954,
  groundSamplePoints: [[-2.395,8.149],[-1.193,8.506],[-3.596,7.791],[-2.694,9.155]],
  groundNapM: 0.964,
  parts: [
  {
    vertices: [
      [-4.417,6.142,-0.55],
      [0.389,7.573,-0.55],
      [4.417,-6.154,-0.55],
      [-0.392,-7.567,-0.55],
      [0.389,7.573,17.825],
      [-4.417,6.142,17.911],
      [4.417,-6.154,17.156],
      [-0.392,-7.567,17.242],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.393,7.57],[-4.413,6.14]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.94,0.72],[5.02,7.38,0.58],[8.28,10.64,0.58],[11.54,13.89,0.58],[14.79,17.15,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.79,
    sill: true,
    ledge: 4.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-98-amsterdam",
  name: "Nieuwe Prinsengracht 98",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02523/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
