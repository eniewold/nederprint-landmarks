// Eva Besnyöstraat 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012110780",
  origin: [128768.85,485060.08],
  groundHeight: 44.788,
  groundSamplePoints: [[4.265,4.857],[3.304,5.701],[5.227,4.012],[4.958,5.646]],
  groundNapM: 1.798,
  parts: [
  {
    vertices: [
      [1.451,5.529,-0.55],
      [5.298,2.15,-0.55],
      [-1.451,-5.531,-0.55],
      [-5.298,-2.154,-0.55],
      [-3.771,-0.416,-0.55],
      [0.706,-3.077,-0.55],
      [1.451,5.529,9.046],
      [-3.771,-0.416,6.13],
      [-3.771,-0.416,8.902],
      [0.706,-3.077,6.016],
      [0.706,-3.077,8.913],
      [-5.298,-2.154,6.24],
      [5.298,2.15,9.039],
      [-1.451,-5.531,6.17],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [10,7,9],
      [7,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,12],
      [12,1,0],
      [13,3,2],
      [3,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.298,2.153],[1.451,5.532]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.66,0.65],[6.67,8.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.0,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-6-amsterdam",
  name: "Eva Besnyöstraat 6",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00014/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
