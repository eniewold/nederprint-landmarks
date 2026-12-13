// Anjeliersstraat 52–54 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169189",
  origin: [120752.54,487916.14],
  groundHeight: 43.545,
  groundSamplePoints: [[2.415,-6.907],[-1.33,-8.218],[6.16,-5.595],[2.762,-7.898]],
  groundNapM: 0.555,
  parts: [
  {
    vertices: [
      [-7.676,3.186,-0.55],
      [2.536,5.438,-0.55],
      [2.148,6.628,-0.55],
      [5.658,7.858,-0.55],
      [9.461,-2.997,-0.55],
      [-5.52,-8.243,-0.55],
      [-9.323,2.61,-0.55],
      [6.221,6.249,-0.55],
      [-5.52,-8.243,11.207],
      [9.461,-2.997,11.202],
      [6.221,6.249,11.193],
      [6.221,6.249,8.669],
      [2.536,5.438,8.563],
      [2.536,5.438,11.194],
      [5.658,7.858,8.568],
      [-7.676,3.186,11.196],
      [-9.323,2.61,11.196],
      [2.148,6.628,8.489],
    ],
    faces: [
      [1,4,5],
      [5,6,0],
      [1,2,3],
      [4,1,7],
      [5,0,1],
      [7,1,3],
      [9,5,4],
      [5,9,8],
      [12,13,11],
      [10,11,13],
      [3,14,7],
      [11,7,14],
      [6,16,15],
      [15,0,6],
      [16,6,5],
      [5,8,16],
      [2,17,3],
      [14,3,17],
      [17,2,1],
      [1,12,17],
      [0,15,12],
      [12,1,0],
      [13,12,15],
      [11,10,9],
      [4,7,11],
      [11,9,4],
      [11,14,12],
      [17,12,14],
      [16,8,15],
      [13,15,8],
      [9,10,13],
      [9,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.521,-8.256],[9.459,-3.009]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.61,0.687],[3.8,5.37,0.65],[6.38,7.94,0.65],[8.95,10.52,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.16,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-3.248,4.726],[-9.324,2.597]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.662],[3.8,5.36,0.65],[6.37,7.94,0.65],[8.95,10.52,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-5254-amsterdam",
  name: "Anjeliersstraat 52–54 (Amsterdam)",
  description: "Anjeliersstraat 52–54 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01318/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
