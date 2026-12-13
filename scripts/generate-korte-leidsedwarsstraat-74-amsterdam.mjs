// Korte Leidsedwarsstraat 74 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172202",
  origin: [120797.42,486232.61],
  groundHeight: 43.99,
  groundSamplePoints: [[2.93,2.92],[2.109,3.852],[3.752,1.988],[3.718,3.615]],
  groundNapM: 1.0,
  parts: [
  {
    vertices: [
      [3.556,0.152,-0.55],
      [1.311,-2.186,-0.55],
      [1.501,-2.367,-0.55],
      [0.067,-3.863,-0.55],
      [-3.696,-0.25,-0.55],
      [0.274,3.887,-0.55],
      [2.709,-0.73,-0.55],
      [1.992,1.938,-0.55],
      [3.514,0.212,-0.55],
      [-3.696,-0.25,14.573],
      [0.067,-3.863,14.613],
      [1.501,-2.367,14.546],
      [1.311,-2.186,14.544],
      [0.274,3.887,14.388],
      [1.992,1.938,14.415],
      [1.992,1.938,12.362],
      [3.514,0.212,12.383],
      [2.492,-0.484,14.476],
      [3.556,0.152,12.397],
      [2.709,-0.73,14.479],
    ],
    faces: [
      [1,2,3],
      [7,4,5],
      [6,8,0],
      [4,1,3],
      [8,6,7],
      [4,7,1],
      [1,7,6],
      [9,4,3],
      [3,10,9],
      [2,11,3],
      [10,3,11],
      [1,12,2],
      [11,2,12],
      [13,5,4],
      [4,9,13],
      [5,13,15],
      [15,7,5],
      [14,15,13],
      [7,15,8],
      [16,8,15],
      [14,17,15],
      [8,16,0],
      [18,0,16],
      [6,19,1],
      [12,1,19],
      [0,18,6],
      [19,6,18],
      [10,11,12],
      [13,9,14],
      [17,14,12],
      [12,19,17],
      [10,12,9],
      [12,14,9],
      [15,17,16],
      [18,16,17],
      [19,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.561,0.163],[0.274,3.892]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.46,3.54,0.54],[4.4,6.44,0.54],[7.34,9.38,0.54],[10.7,12.74,0.54]],
    depth: 0.41,
    arch: 0,
    crown: 13.24,
    sill: true,
    ledge: 4.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-leidsedwarsstraat-74-amsterdam",
  name: "Korte Leidsedwarsstraat 74 (Amsterdam)",
  description: "Korte Leidsedwarsstraat 74 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01544/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004079?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
