// Rozengracht 89 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170143",
  origin: [120493.18,487372.03],
  groundHeight: 43.509,
  groundSamplePoints: [[-3.58,8.624],[-4.858,8.116],[-2.302,9.131],[-3.968,9.6]],
  groundNapM: 0.519,
  parts: [
  {
    vertices: [
      [-5.637,6.34,-0.55],
      [-5.502,6.405,-0.55],
      [-5.533,6.486,-0.55],
      [-0.584,8.505,-0.55],
      [5.682,-6.466,-0.55],
      [0.587,-8.535,-0.55],
      [3.953,-2.335,-0.55],
      [-1.111,-4.476,-0.55],
      [-5.502,6.405,13.054],
      [-5.637,6.34,13.052],
      [-1.111,-4.476,6.806],
      [-1.111,-4.476,13.004],
      [-5.533,6.486,13.054],
      [-0.584,8.505,13.103],
      [0.587,-8.535,6.759],
      [3.953,-2.335,6.939],
      [3.953,-2.335,13.054],
      [5.682,-6.466,6.892],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [7,0,1],
      [1,3,6],
      [6,5,7],
      [7,1,6],
      [0,9,1],
      [8,1,9],
      [10,0,7],
      [10,11,9],
      [0,10,9],
      [12,2,1],
      [1,8,12],
      [2,12,3],
      [13,3,12],
      [14,7,5],
      [7,14,10],
      [11,10,15],
      [15,16,11],
      [14,5,4],
      [4,17,14],
      [6,15,17],
      [17,4,6],
      [3,13,15],
      [15,6,3],
      [16,15,13],
      [10,14,15],
      [17,15,14],
      [9,11,8],
      [13,12,8],
      [16,8,11],
      [13,8,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.526,8.384],[-5.638,6.354]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.54,0.593],[4.62,6.6,0.58],[7.5,9.49,0.58],[10.39,12.38,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.02,
    sill: true,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-89-amsterdam",
  name: "Rozengracht 89 (Amsterdam)",
  description: "Rozengracht 89 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01423/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
