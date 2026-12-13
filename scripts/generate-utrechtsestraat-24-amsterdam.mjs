// Utrechtsestraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178970",
  origin: [121669.51,486419.38],
  groundHeight: 44.519,
  groundSamplePoints: [[3.561,0.89],[3.881,-0.462],[3.24,2.243],[4.582,1.132]],
  groundNapM: 1.529,
  parts: [
  {
    vertices: [
      [-1.561,-3.242,-0.55],
      [-2.705,0.998,-0.55],
      [-3.0,1.956,-0.55],
      [1.608,3.272,-0.55],
      [2.889,-2.138,-0.55],
      [-0.509,2.668,-0.55],
      [0.747,-2.669,-0.55],
      [0.747,-2.669,11.024],
      [2.889,-2.138,7.2],
      [-3.0,1.956,11.264],
      [-2.705,0.998,11.252],
      [-0.509,2.668,11.055],
      [1.608,3.272,7.247],
      [-1.561,-3.242,11.216],
    ],
    faces: [
      [1,2,5],
      [5,3,4],
      [6,0,1],
      [6,5,4],
      [5,6,1],
      [8,6,4],
      [6,8,7],
      [10,2,1],
      [2,10,9],
      [2,9,11],
      [11,5,2],
      [3,12,8],
      [8,4,3],
      [13,1,0],
      [1,13,10],
      [5,11,12],
      [12,3,5],
      [7,0,6],
      [0,7,13],
      [7,8,11],
      [12,11,8],
      [11,9,10],
      [13,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.888,-2.126],[1.606,3.284]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.34,0.598],[5.42,7.44,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.08,
    sill: true,
    ledge: 4.86,
  },
  {
    line: [[-3.001,1.968],[-1.563,-3.231]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.08,0.584],[5.16,7.39,0.58],[8.29,10.53,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-24-amsterdam",
  name: "Utrechtsestraat 24 (Amsterdam)",
  description: "Utrechtsestraat 24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02342/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
