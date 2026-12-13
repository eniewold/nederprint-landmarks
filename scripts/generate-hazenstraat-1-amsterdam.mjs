// Hazenstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168981",
  origin: [120447.13,487123.22],
  groundHeight: 44.024,
  groundSamplePoints: [[-3.728,-1.558],[-4.213,-0.344],[-3.242,-2.773],[-4.703,-1.948]],
  groundNapM: 1.034,
  parts: [
  {
    vertices: [
      [-3.206,1.19,-0.55],
      [-3.308,1.42,-0.55],
      [1.456,3.478,-0.55],
      [3.478,-1.347,-0.55],
      [-1.502,-3.498,-0.55],
      [-3.349,1.122,-0.55],
      [-1.502,-3.498,12.409],
      [3.478,-1.347,12.52],
      [-3.349,1.122,12.511],
      [-3.206,1.19,12.514],
      [1.456,3.478,12.626],
      [-3.308,1.42,12.519],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [6,5,4],
      [5,6,8],
      [5,8,0],
      [9,0,8],
      [2,10,7],
      [7,3,2],
      [1,11,2],
      [10,2,11],
      [9,1,0],
      [1,9,11],
      [7,10,9],
      [8,6,9],
      [11,9,10],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.445,1.372],[-1.503,-3.487]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.34,0.568],[4.42,6.27,0.568],[7.17,9.01,0.568],[9.91,11.76,0.568]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.4,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-1-amsterdam",
  name: "Hazenstraat 1 (Amsterdam)",
  description: "Hazenstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00556/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
