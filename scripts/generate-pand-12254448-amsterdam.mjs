// Pand 12254448 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254448",
  origin: [121911.78,486837.99],
  groundHeight: 43.979,
  groundSamplePoints: [[-1.52,-2.252],[-0.328,-3.061],[-2.713,-1.442],[-2.11,-3.12]],
  groundNapM: 0.989,
  parts: [
  {
    vertices: [
      [-3.146,0.471,-0.55],
      [-1.613,2.733,-0.55],
      [3.157,-0.504,-0.55],
      [1.624,-2.766,-0.55],
      [-1.613,2.733,3.142],
      [-3.146,0.471,3.107],
      [3.157,-0.504,3.141],
      [1.624,-2.766,3.106],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.147,0.484],[1.623,-2.753]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.43,0.615]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254448-amsterdam",
  name: "Pand 12254448 (Amsterdam)",
  description: "Pand 12254448 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track35_Sphere_00120/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
