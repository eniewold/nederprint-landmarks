// Groenpad 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102309",
  origin: [115232.28,486010.79],
  groundHeight: 42.364,
  groundSamplePoints: [[1.438,-4.483],[2.981,-3.986],[-0.105,-4.979],[1.759,-5.482]],
  groundNapM: -0.626,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.11,2.215,-0.55],
      [2.067,4.191,-0.55],
      [4.11,-2.198,-0.55],
      [-2.062,-4.183,-0.55],
      [3.095,0.975,-0.55],
      [-3.08,-1.002,-0.55],
      [2.067,4.191,2.8],
      [-4.11,2.215,2.789],
      [-3.08,-1.002,5.069],
      [-2.062,-4.183,2.799],
      [4.11,-2.198,2.814],
      [3.095,0.975,5.078],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [5,0,4],
      [2,5,4],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [9,3,2],
      [2,10,9],
      [1,6,4],
      [11,4,6],
      [4,11,10],
      [10,2,4],
      [7,8,11],
      [11,6,7],
      [8,9,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.061,-4.19],[4.11,-2.205]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.48,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenpad-15-amsterdam",
  name: "Groenpad 15",
  description: "De gevel aan de waterzijde is circa 6,48 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_02046/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
