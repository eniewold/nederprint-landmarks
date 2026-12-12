// Ruysdaelkade 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012205606",
  origin: [120923.9,485816.37],
  groundHeight: 43.114,
  groundSamplePoints: [[-0.532,3.02],[-0.801,-2.965]],
  groundNapM: 0.124,
  parts: [
  {
    vertices: [
      [-1.25,1.682,-0.55],
      [1.399,1.573,-0.55],
      [1.26,-1.708,-0.55],
      [-1.421,-1.608,-0.55],
      [1.399,1.573,2.841],
      [-1.25,1.682,2.801],
      [1.26,-1.708,2.841],
      [-1.421,-1.608,2.801],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [4,6,1],
      [2,1,6],
      [3,5,0],
      [5,3,7],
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
    line: [[-1.25,1.699],[-1.421,-1.591]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-8-amsterdam",
  name: "Ruysdaelkade 8",
  description: "De gevel aan de waterzijde is circa 3,29 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000639/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
