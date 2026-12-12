// Nassaukade 167 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012236191",
  origin: [120071.67,487090.57],
  groundHeight: 43.539,
  groundSamplePoints: [[8.373,2.241],[8.786,0.647],[7.96,3.835],[9.389,2.504]],
  groundNapM: 0.549,
  parts: [
  {
    vertices: [
      [-5.536,-4.796,-0.55],
      [-7.166,1.585,-0.55],
      [5.52,4.919,-0.55],
      [6.24,5.089,-0.55],
      [7.893,-1.289,-0.55],
      [7.893,-1.289,14.056],
      [6.24,5.089,14.109],
      [5.52,4.919,14.128],
      [-7.166,1.585,14.468],
      [-5.536,-4.796,14.416],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [3,6,5],
      [5,4,3],
      [2,7,6],
      [6,3,2],
      [1,8,7],
      [7,2,1],
      [5,0,4],
      [0,5,9],
      [9,1,0],
      [1,9,8],
      [6,7,5],
      [9,5,7],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.892,-1.286],[6.24,5.09]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.71,3.51,0.72],[4.25,6.53,0.65],[8.03,10.31,0.65],[11.25,13.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.04,
    sill: false,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-167-amsterdam",
  name: "Nassaukade 167",
  description: "De gevel aan de waterzijde is circa 6,59 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00638/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
