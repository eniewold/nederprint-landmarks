// Schippersstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181937",
  origin: [122213.58,487407.95],
  groundHeight: 44.827,
  groundSamplePoints: [[3.253,-3.053],[3.86,-2.418],[2.647,-3.688],[4.013,-3.778]],
  groundNapM: 1.837,
  parts: [
  {
    vertices: [
      [3.49,-0.854,-0.55],
      [1.065,-3.396,-0.55],
      [-3.484,0.815,-0.55],
      [-1.087,3.401,-0.55],
      [-2.287,-0.294,-0.55],
      [0.323,2.091,-0.55],
      [2.191,-2.214,-0.55],
      [-1.087,3.401,11.2],
      [-3.484,0.815,11.233],
      [-0.265,1.319,12.454],
      [-0.265,1.319,10.922],
      [-1.051,0.692,10.953],
      [-1.051,0.692,14.023],
      [1.065,-3.396,11.158],
      [2.191,-2.214,14.022],
      [3.49,-0.854,11.044],
      [-2.287,-0.294,11.001],
      [-2.287,-0.294,11.288],
      [0.323,2.091,10.921],
      [0.323,2.091,10.926],
      [0.321,2.088,10.926],
    ],
    faces: [
      [3,4,2],
      [4,3,5],
      [5,0,6],
      [4,6,1],
      [4,5,6],
      [7,3,2],
      [2,8,7],
      [11,12,9],
      [9,10,11],
      [6,14,13],
      [13,1,6],
      [0,15,6],
      [14,6,15],
      [16,2,4],
      [2,16,8],
      [16,17,11],
      [12,11,17],
      [19,20,18],
      [10,9,20],
      [5,18,0],
      [15,0,18],
      [3,7,18],
      [18,5,3],
      [19,18,7],
      [16,4,1],
      [16,13,17],
      [13,16,1],
      [11,10,7],
      [8,16,11],
      [19,7,20],
      [20,7,10],
      [8,11,7],
      [13,12,17],
      [12,13,14],
      [18,20,15],
      [14,15,20],
      [9,12,14],
      [9,14,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.064,-3.391],[3.49,-0.85]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.38,0.72],[5.46,7.99,0.58],[8.89,11.42,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.06,
    sill: true,
    ledge: 4.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersstraat-2-amsterdam",
  name: "Schippersstraat 2 (Amsterdam)",
  description: "Schippersstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004491?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
