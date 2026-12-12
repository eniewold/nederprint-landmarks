// Seranggracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012117348",
  origin: [124072.41,487859.53],
  groundHeight: 43.524,
  groundSamplePoints: [[-6.694,1.943],[-7.01,0.86],[-6.379,3.026],[-7.702,2.237]],
  groundNapM: 0.534,
  parts: [
  {
    vertices: [
      [-4.767,3.732,-0.55],
      [6.026,0.596,-0.55],
      [4.767,-3.737,-0.55],
      [-6.029,-0.6,-0.55],
      [6.026,0.596,12.413],
      [-4.767,3.732,14.213],
      [4.767,-3.737,12.464],
      [-6.029,-0.6,14.264],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-4.767,3.732],[-6.029,-0.601]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.51,0.65],[6.52,8.17,0.65],[9.18,10.84,0.65],[11.85,13.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.14,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-13-amsterdam",
  name: "Seranggracht 13",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02981/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
