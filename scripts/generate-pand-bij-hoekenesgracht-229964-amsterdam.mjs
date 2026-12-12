// Pand bij Hoekenesgracht (229964) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012229964",
  origin: [114837.74,485841.25],
  groundHeight: 42.576,
  groundSamplePoints: [[2.232,0.706],[2.458,-0.007],[3.459,0.31]],
  groundNapM: -0.414,
  parts: [
  {
    vertices: [
      [-1.399,1.114,-0.55],
      [0.495,1.713,-0.55],
      [1.397,-1.14,-0.55],
      [-0.497,-1.739,-0.55],
      [1.397,-1.14,2.707],
      [0.495,1.713,2.704],
      [-0.497,-1.739,2.505],
      [-1.399,1.114,2.502],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.396,-1.127],[0.494,1.725]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.0,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-229964-amsterdam",
  name: "Pand bij Hoekenesgracht (229964)",
  description: "De gevel aan de waterzijde is circa 2,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_01136/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
