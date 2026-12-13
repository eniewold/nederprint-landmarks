// Vijzelstraat 69 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175164",
  origin: [121328.25,486428.09],
  groundHeight: 44.084,
  groundSamplePoints: [[-3.503,0.75],[-3.901,-1.11],[-3.105,2.61],[-4.53,0.97]],
  groundNapM: 1.094,
  parts: [
  {
    vertices: [
      [1.389,-4.198,-0.55],
      [-2.977,-3.245,-0.55],
      [-1.385,4.194,-0.55],
      [2.986,3.264,-0.55],
      [0.392,3.815,-0.55],
      [-1.234,-3.626,-0.55],
      [-1.234,-3.626,13.909],
      [1.389,-4.198,10.053],
      [-1.385,4.194,10.642],
      [-2.977,-3.245,10.618],
      [2.986,3.264,10.184],
      [0.392,3.815,13.993],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [7,5,0],
      [5,7,6],
      [9,2,1],
      [2,9,8],
      [9,1,5],
      [5,6,9],
      [3,10,7],
      [7,0,3],
      [4,11,10],
      [10,3,4],
      [2,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [11,8,9],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.387,4.188],[-2.979,-3.252]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,4.21,0.581],[5.29,7.65,0.58],[8.55,10.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.56,
    sill: true,
    ledge: 4.73,
  },
  {
    line: [[1.388,-4.204],[2.985,3.258]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.93,0.582],[5.01,7.14,0.58],[8.04,10.16,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelstraat-69-amsterdam",
  name: "Vijzelstraat 69 (Amsterdam)",
  description: "Vijzelstraat 69 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01104/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005292?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
