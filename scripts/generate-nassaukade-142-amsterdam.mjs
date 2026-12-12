// Nassaukade 142 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162782",
  origin: [120037.03,487301.46],
  groundHeight: 43.908,
  groundSamplePoints: [[7.716,-1.839],[7.247,-3.29],[8.184,-0.388],[8.715,-2.161]],
  groundNapM: 0.918,
  parts: [
  {
    vertices: [
      [-5.384,4.416,-0.55],
      [7.369,1.474,-0.55],
      [5.495,-4.33,-0.55],
      [-7.33,-1.608,-0.55],
      [7.369,1.474,14.016],
      [-5.384,4.416,14.43],
      [5.495,-4.33,14.032],
      [-7.33,-1.608,14.447],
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
    line: [[5.494,-4.326],[7.368,1.478]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.51,6.78,0.65],[7.79,10.07,0.65],[11.08,13.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.0,
    sill: false,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-142-amsterdam",
  name: "Nassaukade 142",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01108/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
