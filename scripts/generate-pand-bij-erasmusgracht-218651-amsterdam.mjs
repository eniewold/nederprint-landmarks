// Pand bij Erasmusgracht (218651) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012218651",
  origin: [118798.94,487819.54],
  groundHeight: 43.697,
  groundSamplePoints: [[0.418,-2.307],[1.156,-2.172],[-0.32,-2.441],[0.607,-3.339]],
  groundNapM: 0.707,
  parts: [
  {
    vertices: [
      [-1.658,0.712,-0.55],
      [1.293,1.251,-0.55],
      [1.651,-0.717,-0.55],
      [-1.3,-1.256,-0.55],
      [1.293,1.251,4.731],
      [-1.658,0.712,3.875],
      [1.651,-0.717,2.986],
      [-1.3,-1.256,2.13],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.3,-1.248],[1.651,-0.709]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.14,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-erasmusgracht-218651-amsterdam",
  name: "Pand bij Erasmusgracht (218651)",
  description: "De gevel aan de waterzijde is circa 3,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_11_49_44_00987/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
