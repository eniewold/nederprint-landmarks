// Nieuwe Looiersstraat 46 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179897",
  origin: [121281.64,485983.68],
  groundHeight: 43.927,
  groundSamplePoints: [[0.857,4.497],[-0.088,4.676],[1.803,4.318],[1.052,5.529]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [-1.283,3.541,-0.55],
      [2.497,2.827,-0.55],
      [1.29,-3.516,-0.55],
      [-2.488,-2.797,-0.55],
      [0.624,3.181,-0.55],
      [-0.468,-3.181,-0.55],
      [0.624,3.181,12.714],
      [-1.283,3.541,10.844],
      [2.497,2.827,11.078],
      [-2.488,-2.797,10.863],
      [-0.468,-3.181,12.844],
      [1.29,-3.516,11.308],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [7,0,3],
      [3,9,7],
      [11,5,2],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.497,2.813],[-1.284,3.528]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.47,0.72],[4.99,7.33,0.58],[8.23,10.58,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.5,
    sill: true,
    ledge: 4.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-looiersstraat-46-amsterdam",
  name: "Nieuwe Looiersstraat 46 (Amsterdam)",
  description: "Nieuwe Looiersstraat 46 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00875/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003914?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
