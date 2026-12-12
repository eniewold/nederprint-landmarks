// Nico Jessekade 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160701",
  origin: [128568.49,484844.31],
  groundHeight: 44.817,
  groundSamplePoints: [[-3.252,2.847],[-1.932,4.351],[-4.572,1.344],[-4.041,3.54]],
  groundNapM: 1.827,
  parts: [
  {
    vertices: [
      [0.403,4.964,-0.55],
      [4.875,1.038,-0.55],
      [-0.399,-4.969,-0.55],
      [-4.878,-1.048,-0.55],
      [4.875,1.038,9.106],
      [0.403,4.964,8.981],
      [-0.399,-4.969,9.479],
      [-4.878,-1.048,9.354],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[0.403,4.963],[-4.878,-1.05]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.68,0.65],[6.69,8.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.03,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "nico-jessekade-13-amsterdam",
  name: "Nico Jessekade 13",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02031/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
