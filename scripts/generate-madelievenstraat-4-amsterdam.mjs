// Madelievenstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168235",
  origin: [120447.21,487784.63],
  groundHeight: 44.124,
  groundSamplePoints: [[-1.291,3.62],[-4.028,2.663],[1.447,4.577],[-1.637,4.611]],
  groundNapM: 1.134,
  parts: [
  {
    vertices: [
      [-4.686,-4.277,-0.55],
      [-6.316,0.421,-0.55],
      [4.633,4.249,-0.55],
      [6.34,-0.448,-0.55],
      [-4.686,-4.277,11.118],
      [6.34,-0.448,11.085],
      [4.633,4.249,11.053],
      [-6.316,0.421,11.086],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,6],
      [6,2,1],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.63,4.26],[-6.32,0.431]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.57,0.649],[3.76,5.3,0.649],[6.31,7.84,0.649],[8.85,10.38,0.649]],
    depth: 0.41,
    arch: 0,
    crown: 11.02,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[6.337,-0.438],[4.63,4.26]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.57,0.544],[3.76,5.3,0.544],[6.31,7.84,0.544],[8.85,10.38,0.544]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "madelievenstraat-4-amsterdam",
  name: "Madelievenstraat 4 (Amsterdam)",
  description: "Madelievenstraat 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01099/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004238?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
