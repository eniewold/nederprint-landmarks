// Jan Vrijmanstraat 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012094666",
  origin: [128653.5,484874.66],
  groundHeight: 44.959,
  groundSamplePoints: [[4.53,5.157],[5.551,4.258],[3.51,6.055],[5.224,5.945]],
  groundNapM: 1.969,
  parts: [
  {
    vertices: [
      [-1.61,-5.933,-0.55],
      [-5.662,-2.361,-0.55],
      [1.598,5.942,-0.55],
      [5.679,2.348,-0.55],
      [-5.662,-2.361,9.224],
      [-1.61,-5.933,9.227],
      [5.679,2.348,8.933],
      [1.598,5.942,8.931],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.679,2.346],[1.597,5.941]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.6,0.65],[6.61,8.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.91,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-21-amsterdam",
  name: "Jan Vrijmanstraat 21",
  description: "De gevel aan de waterzijde is circa 5,44 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02067/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
