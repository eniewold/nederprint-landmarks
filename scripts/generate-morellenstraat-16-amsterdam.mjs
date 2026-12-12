// Morellenstraat 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128264",
  origin: [121915.09,491618.19],
  groundHeight: 44.237,
  groundSamplePoints: [[4.817,-1.328],[4.485,-2.533],[5.149,-0.123],[5.829,-1.607]],
  groundNapM: 1.247,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.858,3.397,-0.55],
      [4.181,1.455,-0.55],
      [2.851,-3.365,-0.55],
      [-4.188,-1.424,-0.55],
      [4.181,1.455,7.223],
      [-2.858,3.397,7.177],
      [2.851,-3.365,7.213],
      [-4.188,-1.424,7.168],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.851,-3.379],[4.18,1.441]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.17,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-16-amsterdam",
  name: "Morellenstraat 16",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000270/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
