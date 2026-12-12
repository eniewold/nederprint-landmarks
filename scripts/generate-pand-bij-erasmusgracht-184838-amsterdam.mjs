// Pand bij Erasmusgracht (184838) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012184838",
  origin: [118831.73,487826.32],
  groundHeight: 43.821,
  groundSamplePoints: [[0.427,-2.307],[-0.311,-2.442],[1.164,-2.173],[0.615,-3.34]],
  groundNapM: 0.831,
  parts: [
  {
    vertices: [
      [1.66,-0.719,-0.55],
      [-1.292,-1.258,-0.55],
      [-1.65,0.71,-0.55],
      [1.302,1.247,-0.55],
      [-1.292,-1.258,2.059],
      [1.66,-0.719,2.191],
      [1.302,1.247,3.696],
      [-1.65,0.71,3.565],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.292,-1.249],[1.66,-0.71]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-erasmusgracht-184838-amsterdam",
  name: "Pand bij Erasmusgracht (184838)",
  description: "De gevel aan de waterzijde is circa 3,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_12_21_54_00023/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
