// Nassaukade 144 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159278",
  origin: [120034.12,487289.3],
  groundHeight: 43.924,
  groundSamplePoints: [[7.805,-1.563],[7.485,-3.084],[8.125,-0.042],[8.833,-1.779]],
  groundNapM: 0.934,
  parts: [
  {
    vertices: [
      [5.844,-4.329,-0.55],
      [-6.954,-1.956,-0.55],
      [-5.822,4.432,-0.55],
      [7.125,1.753,-0.55],
      [-6.954,-1.956,14.413],
      [5.844,-4.329,14.031],
      [7.125,1.753,13.993],
      [-5.822,4.432,14.38],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.844,-4.326],[7.124,1.756]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.59,0.72],[4.47,6.75,0.65],[7.64,9.92,0.65],[11.34,13.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.98,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-144-amsterdam",
  name: "Nassaukade 144",
  description: "De gevel aan de waterzijde is circa 6,22 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
