// Pand bij Zwanenburgwal (254456) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254456",
  origin: [121888.56,486875.62],
  groundHeight: 43.99,
  groundSamplePoints: [[-3.575,2.433],[-3.19,2.999],[-3.96,1.868],[-4.443,3.025]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [-3.229,0.53,-0.55],
      [-1.688,2.792,-0.55],
      [3.221,-0.535,-0.55],
      [1.676,-2.822,-0.55],
      [-1.688,2.792,3.148],
      [-3.229,0.53,3.091],
      [3.221,-0.535,3.193],
      [1.676,-2.822,3.136],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-1.689,2.804],[-3.229,0.543]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.43,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zwanenburgwal-254456-amsterdam",
  name: "Pand bij Zwanenburgwal (254456)",
  description: "De gevel aan de waterzijde is circa 2,74 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03745/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
