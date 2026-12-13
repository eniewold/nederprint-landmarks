// Prinseneiland 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176913",
  origin: [120992.89,488840.85],
  groundHeight: 44.291,
  groundSamplePoints: [[9.103,-0.854],[9.249,0.845],[8.958,-2.553],[10.149,-0.944]],
  groundNapM: 1.301,
  parts: [
  {
    vertices: [
      [8.049,2.661,-0.55],
      [7.466,-4.134,-0.55],
      [-7.992,-2.384,-0.55],
      [-7.94,3.961,-0.55],
      [-2.281,3.392,-0.55],
      [7.901,0.922,-0.55],
      [-7.958,1.877,-0.55],
      [-2.281,3.392,10.041],
      [-7.94,3.961,9.837],
      [8.049,2.661,9.828],
      [-7.958,1.877,13.772],
      [-7.992,-2.384,13.817],
      [7.466,-4.134,13.204],
      [7.901,0.922,13.134],
    ],
    faces: [
      [4,5,1],
      [4,2,6],
      [6,3,4],
      [5,4,0],
      [2,4,1],
      [3,8,4],
      [7,4,8],
      [4,7,9],
      [9,0,4],
      [8,3,6],
      [6,10,8],
      [12,2,1],
      [2,12,11],
      [5,13,1],
      [12,1,13],
      [10,6,2],
      [2,11,10],
      [0,9,5],
      [13,5,9],
      [11,12,13],
      [13,10,11],
      [7,8,10],
      [13,9,7],
      [7,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.467,-4.137],[8.049,2.659]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.35,0.525],[5.43,7.93,0.525],[8.83,11.34,0.525]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.98,
    sill: true,
    ledge: 4.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-27-amsterdam",
  name: "Prinseneiland 27 (Amsterdam)",
  description: "Prinseneiland 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00663/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004579?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
