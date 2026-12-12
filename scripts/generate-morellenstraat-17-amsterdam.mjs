// Morellenstraat 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012109682",
  origin: [121916.42,491623.01],
  groundHeight: 44.288,
  groundSamplePoints: [[4.816,-1.328],[4.484,-2.533],[5.148,-0.123],[5.828,-1.607]],
  groundNapM: 1.298,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.851,-3.365,-0.55],
      [-4.188,-1.423,-0.55],
      [-2.858,3.397,-0.55],
      [4.179,1.456,-0.55],
      [-4.188,-1.423,7.126],
      [2.851,-3.365,7.147],
      [4.179,1.456,7.16],
      [-2.858,3.397,7.139],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[2.85,-3.379],[4.179,1.441]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.11,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-17-amsterdam",
  name: "Morellenstraat 17",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000270/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
