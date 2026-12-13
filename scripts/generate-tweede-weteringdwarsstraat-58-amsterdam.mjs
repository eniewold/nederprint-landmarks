// Tweede Weteringdwarsstraat 58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167512",
  origin: [121136.62,486044.88],
  groundHeight: 43.958,
  groundSamplePoints: [[1.247,6.39],[3.252,5.987],[-0.758,6.792],[1.453,7.419]],
  groundNapM: 0.968,
  parts: [
  {
    vertices: [
      [4.991,4.275,-0.55],
      [3.157,-5.012,-0.55],
      [1.406,-4.665,-0.55],
      [1.114,-6.143,-0.55],
      [-2.974,-5.335,-0.55],
      [-2.682,-3.858,-0.55],
      [-4.868,-3.425,-0.55],
      [-3.029,5.884,-0.55],
      [-0.178,5.285,-0.55],
      [-0.178,5.285,12.82],
      [-3.029,5.884,12.817],
      [4.991,4.275,12.826],
      [-4.868,-3.425,12.669],
      [-2.682,-3.858,12.672],
      [-2.974,-5.335,12.648],
      [1.114,-6.143,12.653],
      [1.406,-4.665,12.677],
      [3.157,-5.012,12.679],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [8,0,2],
      [3,5,2],
      [5,7,8],
      [8,2,5],
      [7,10,8],
      [9,8,10],
      [8,9,0],
      [11,0,9],
      [12,7,6],
      [7,12,10],
      [12,6,5],
      [5,13,12],
      [14,4,3],
      [3,15,14],
      [2,16,15],
      [15,3,2],
      [14,5,4],
      [5,14,13],
      [16,2,1],
      [1,17,16],
      [0,11,17],
      [17,1,0],
      [14,15,13],
      [10,12,13],
      [17,11,16],
      [16,13,15],
      [9,10,13],
      [9,16,11],
      [9,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.991,4.261],[-3.029,5.871]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.01,0.614],[4.2,6.17,0.614],[7.18,9.15,0.614],[10.16,12.13,0.614]],
    depth: 0.41,
    arch: 0,
    crown: 12.77,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-58-amsterdam",
  name: "Tweede Weteringdwarsstraat 58 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 58 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00510/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
