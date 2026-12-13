// Goudsbloemstraat 187–189 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168632",
  origin: [120565.27,488156.38],
  groundHeight: 43.377,
  groundSamplePoints: [[-1.721,7.461],[-4.048,6.908],[0.607,8.014],[-1.963,8.482]],
  groundNapM: 0.387,
  parts: [
  {
    vertices: [
      [-6.064,5.041,-0.55],
      [3.246,7.254,-0.55],
      [6.056,-5.028,-0.55],
      [-3.249,-7.267,-0.55],
      [5.642,-3.218,-0.55],
      [-3.674,-5.41,-0.55],
      [-5.694,3.421,-0.55],
      [3.603,5.698,-0.55],
      [-6.064,5.041,12.06],
      [-5.694,3.421,14.233],
      [3.246,7.254,12.225],
      [3.603,5.698,14.313],
      [5.642,-3.218,14.304],
      [-3.674,-5.41,14.223],
      [-3.249,-7.267,11.831],
      [6.056,-5.028,11.969],
    ],
    faces: [
      [5,2,3],
      [4,5,6],
      [7,0,1],
      [6,7,4],
      [2,5,4],
      [0,7,6],
      [8,0,6],
      [6,9,8],
      [0,8,1],
      [10,1,8],
      [1,10,7],
      [11,7,10],
      [7,11,12],
      [12,4,7],
      [14,5,3],
      [5,14,13],
      [14,3,2],
      [2,15,14],
      [4,12,15],
      [15,2,4],
      [13,6,5],
      [6,13,9],
      [8,9,10],
      [11,10,9],
      [14,12,13],
      [12,14,15],
      [12,11,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.247,7.254],[-6.064,5.041]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.0,0.567],[4.19,6.15,0.567],[7.16,9.13,0.567],[10.14,12.1,0.567]],
    depth: 0.41,
    arch: 0,
    crown: 12.74,
    sill: false,
    ledge: 3.52,
  },
  {
    line: [[-3.249,-7.267],[6.057,-5.029]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.94,0.567],[4.13,6.02,0.567],[7.03,8.93,0.567],[9.94,11.84,0.567]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-187189-amsterdam",
  name: "Goudsbloemstraat 187–189 (Amsterdam)",
  description: "Goudsbloemstraat 187–189 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01383/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
