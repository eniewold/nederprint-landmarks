// Admiralengracht 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119155",
  origin: [118986.95,486550.51],
  groundHeight: 43.646,
  groundSamplePoints: [[-6.423,-0.635],[-6.276,-2.128],[-6.571,0.857],[-7.468,-0.739]],
  groundNapM: 0.656,
  parts: [
  {
    vertices: [
      [-5.374,2.474,-0.55],
      [4.777,3.48,-0.55],
      [5.367,-2.492,-0.55],
      [-4.784,-3.497,-0.55],
      [4.777,3.48,12.316],
      [-5.374,2.474,12.499],
      [5.367,-2.492,12.257],
      [-4.784,-3.497,12.441],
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
    line: [[-5.375,2.483],[-4.785,-3.488]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.92,0.72],[4.11,5.99,0.65],[7.0,8.88,0.65],[9.89,11.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.41,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-28-amsterdam",
  name: "Admiralengracht 28",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01142/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
