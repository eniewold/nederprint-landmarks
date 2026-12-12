// Pand bij Burgemeester Cramergracht (191267) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012191267",
  origin: [117106.97,486857.97],
  groundHeight: 42.616,
  groundSamplePoints: [[3.369,0.034]],
  groundNapM: -0.374,
  parts: [
  {
    vertices: [
      [2.05,-2.851,-0.55],
      [-1.997,-2.893,-0.55],
      [-2.055,2.821,-0.55],
      [1.99,2.862,-0.55],
      [-1.997,-2.893,3.108],
      [2.05,-2.851,3.083],
      [1.99,2.862,3.108],
      [-2.055,2.821,3.132],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.99,2.877],[-2.056,2.836]],
    margin: 0.24,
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
  slug: "pand-bij-burgemeester-cramergracht-191267-amsterdam",
  name: "Pand bij Burgemeester Cramergracht (191267)",
  description: "De gevel aan de waterzijde is circa 4,05 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00802/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
