// Pand bij Hollandiagracht (251351) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251351",
  origin: [129339.2,484553.57],
  groundHeight: 44.497,
  groundSamplePoints: [[-2.102,1.832],[-2.822,1.004],[-1.383,2.661],[-2.895,2.521]],
  groundNapM: 1.507,
  parts: [
  {
    vertices: [
      [-2.521,-0.709,-0.55],
      [0.356,2.604,-0.55],
      [2.523,0.707,-0.55],
      [-0.354,-2.606,-0.55],
      [0.356,2.604,3.177],
      [-2.521,-0.709,3.175],
      [2.523,0.707,3.21],
      [-0.354,-2.606,3.208],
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
    line: [[0.356,2.604],[-2.522,-0.71]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.5,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hollandiagracht-251351-amsterdam",
  name: "Pand bij Hollandiagracht (251351)",
  description: "De gevel aan de waterzijde is circa 4,39 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02845/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
