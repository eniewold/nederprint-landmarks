// Spuistraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179351",
  origin: [121392.76,487773.4],
  groundHeight: 43.841,
  groundSamplePoints: [[-2.01,3.358],[-3.862,2.931],[-2.772,4.081],[-4.952,1.781]],
  groundNapM: 0.851,
  parts: [
  {
    vertices: [
      [0.061,3.564,-0.55],
      [3.918,1.478,-0.55],
      [0.625,-3.682,-0.55],
      [-4.301,-1.035,-0.55],
      [1.166,2.966,-0.55],
      [1.534,2.768,-0.55],
      [-1.939,-2.305,-0.55],
      [-3.02,-1.724,-0.55],
      [0.061,3.564,10.791],
      [-4.301,-1.035,10.695],
      [0.625,-3.682,9.952],
      [3.918,1.478,9.159],
      [1.166,2.966,12.924],
      [-1.939,-2.305,14.246],
      [-1.939,-2.305,13.224],
      [1.534,2.768,13.157],
      [1.166,2.966,13.136],
      [-0.326,1.177,13.15],
      [-1.764,-1.378,14.648],
      [-1.764,-1.378,13.195],
      [-3.02,-1.724,13.163],
      [-0.575,-1.176,13.231],
    ],
    faces: [
      [6,0,4],
      [5,1,2],
      [0,6,7],
      [0,7,3],
      [6,5,2],
      [5,6,4],
      [9,0,3],
      [0,9,8],
      [1,11,2],
      [10,2,11],
      [0,8,4],
      [12,4,8],
      [10,6,2],
      [14,10,13],
      [6,10,14],
      [12,16,15],
      [5,4,12],
      [12,15,5],
      [16,12,17],
      [5,15,11],
      [11,1,5],
      [13,19,14],
      [19,13,18],
      [20,7,6],
      [6,14,20],
      [18,21,19],
      [9,3,7],
      [7,20,9],
      [11,15,21],
      [13,10,21],
      [21,18,13],
      [11,21,10],
      [8,17,12],
      [17,8,9],
      [17,9,20],
      [15,16,17],
      [19,21,17],
      [20,14,19],
      [15,17,21],
      [20,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.06,3.579],[-4.301,-1.02]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.22,0.656],[5.3,7.67,0.58],[8.57,10.94,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.58,
    sill: true,
    ledge: 4.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-17-amsterdam",
  name: "Spuistraat 17 (Amsterdam)",
  description: "Spuistraat 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01111/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
