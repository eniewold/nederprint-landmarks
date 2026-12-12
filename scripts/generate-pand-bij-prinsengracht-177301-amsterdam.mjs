// Pand bij Prinsengracht (177301) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177301",
  origin: [120928.89,488097.81],
  groundHeight: 44.532,
  groundSamplePoints: [[3.064,-1.841],[2.241,-3.227],[3.887,-0.456],[3.966,-2.378]],
  groundNapM: 1.542,
  parts: [
  {
    vertices: [
      [-3.574,-1.497,-0.55],
      [-0.221,3.892,-0.55],
      [3.548,1.631,-0.55],
      [0.257,-3.911,-0.55],
      [-0.221,3.892,3.612],
      [-3.574,-1.497,3.659],
      [3.548,1.631,3.257],
      [0.257,-3.911,3.294],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.257,-3.923],[3.549,1.619]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.63,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-prinsengracht-177301-amsterdam",
  name: "Pand bij Prinsengracht (177301)",
  description: "De gevel aan de waterzijde is circa 6,45 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00568/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
