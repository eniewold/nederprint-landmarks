// Snellerwaardgracht 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012205898",
  origin: [127192.95,478558.8],
  groundHeight: 41.641,
  groundSamplePoints: [[0.168,3.006],[-0.764,3.058],[1.101,2.953],[0.227,4.054]],
  groundNapM: -1.349,
  parts: [
  {
    vertices: [
      [-1.844,-1.551,-0.55],
      [-1.833,-1.297,-0.55],
      [-1.935,-1.296,-0.55],
      [-1.771,1.763,-0.55],
      [1.958,1.552,-0.55],
      [1.778,-1.754,-0.55],
      [1.778,-1.754,2.904],
      [1.958,1.552,2.893],
      [-1.771,1.763,2.894],
      [-1.935,-1.296,2.904],
      [-1.833,-1.297,2.904],
      [-1.844,-1.551,2.904],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,5],
      [6,5,7],
      [8,3,2],
      [2,9,8],
      [9,2,1],
      [1,10,9],
      [11,0,5],
      [5,6,11],
      [3,8,7],
      [7,4,3],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.957,1.553],[-1.772,1.763]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.21,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "snellerwaardgracht-2-amsterdam",
  name: "Snellerwaardgracht 2",
  description: "De gevel aan de waterzijde is circa 3,73 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_01021/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
