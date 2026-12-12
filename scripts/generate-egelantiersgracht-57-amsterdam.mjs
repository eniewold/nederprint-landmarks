// Egelantiersgracht 57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172693",
  origin: [120601.73,487680.95],
  groundHeight: 43.281,
  groundSamplePoints: [[-2.591,7.302],[-0.763,7.914],[-4.419,6.69],[-2.924,8.298]],
  groundNapM: 0.291,
  parts: [
  {
    vertices: [
      [5.805,-4.776,-0.55],
      [-1.451,-7.28,-0.55],
      [-5.817,4.804,-0.55],
      [1.495,7.253,-0.55],
      [-1.451,-7.28,14.399],
      [5.805,-4.776,14.413],
      [1.495,7.253,14.452],
      [-5.817,4.804,14.438],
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
    line: [[1.493,7.246],[-5.818,4.798]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.61,0.65],[6.62,8.33,0.65],[9.34,11.04,0.65],[12.05,13.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.4,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-57-amsterdam",
  name: "Egelantiersgracht 57",
  description: "De gevel aan de waterzijde is circa 7,71 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00798/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
