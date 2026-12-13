// Sint Pieterspoortsteeg 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179132",
  origin: [121442.71,487179.78],
  groundHeight: 44.015,
  groundSamplePoints: [[-2.668,-9.172],[-1.657,-9.474],[-3.678,-8.871],[-2.968,-10.179]],
  groundNapM: 1.025,
  parts: [
  {
    vertices: [
      [-0.265,-8.493,-0.55],
      [-4.306,-7.288,-0.55],
      [0.252,8.448,-0.55],
      [4.311,7.3,-0.55],
      [3.06,2.98,-0.55],
      [-0.928,4.374,-0.55],
      [3.06,2.98,9.541],
      [3.06,2.98,3.734],
      [-0.928,4.374,3.795],
      [-0.928,4.374,9.497],
      [-4.306,-7.288,9.354],
      [0.252,8.448,2.894],
      [4.311,7.3,2.778],
      [-0.265,-8.493,9.401],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [8,9,6],
      [6,7,8],
      [8,5,1],
      [8,10,9],
      [10,8,1],
      [11,2,5],
      [5,8,11],
      [2,11,12],
      [12,3,2],
      [3,12,4],
      [7,4,12],
      [10,1,0],
      [0,13,10],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [11,8,12],
      [7,12,8],
      [9,10,6],
      [13,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.303,-7.276],[-0.261,-8.481]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.39,6.09,0.58],[6.99,8.69,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.33,
    sill: true,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-pieterspoortsteeg-27-amsterdam",
  name: "Sint Pieterspoortsteeg 27 (Amsterdam)",
  description: "Sint Pieterspoortsteeg 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005021?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
