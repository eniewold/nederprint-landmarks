// Nassaukade 141 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157005",
  origin: [120038.91,487307.36],
  groundHeight: 43.892,
  groundSamplePoints: [[7.653,-2.112],[7.233,-3.411],[8.093,-0.749],[8.652,-2.434]],
  groundNapM: 0.902,
  parts: [
  {
    vertices: [
      [-5.316,4.551,-0.55],
      [7.33,1.279,-0.55],
      [5.489,-4.426,-0.55],
      [-7.264,-1.484,-0.55],
      [7.33,1.279,14.035],
      [-5.316,4.551,14.406],
      [5.489,-4.426,14.101],
      [-7.264,-1.484,14.477],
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
    line: [[5.488,-4.422],[7.33,1.281]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.64,0.72],[3.83,5.46,0.65],[6.47,8.1,0.65],[9.11,10.74,0.65],[11.75,13.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.02,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-141-amsterdam",
  name: "Nassaukade 141",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01107/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
