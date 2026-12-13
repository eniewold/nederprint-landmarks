// Kerkstraat 195 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175657",
  origin: [121153.44,486269.09],
  groundHeight: 43.984,
  groundSamplePoints: [[1.345,5.799],[2.233,5.591],[0.456,6.007],[1.584,6.822]],
  groundNapM: 0.994,
  parts: [
  {
    vertices: [
      [0.747,-4.885,-0.55],
      [-2.807,-4.053,-0.55],
      [-0.739,4.914,-0.55],
      [2.815,4.082,-0.55],
      [1.507,-1.59,-0.55],
      [-2.042,-0.736,-0.55],
      [-2.042,-0.736,13.524],
      [-2.807,-4.053,8.8],
      [-0.739,4.914,8.405],
      [1.507,-1.59,13.448],
      [2.815,4.082,8.311],
      [0.747,-4.885,8.753],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [11,1,0],
      [1,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,10],
      [10,8,6],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.807,-4.065],[0.747,-4.898]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.36,0.72],[4.44,6.17,0.58],[7.07,8.8,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.44,
    sill: true,
    ledge: 3.88,
  },
  {
    line: [[2.814,4.069],[-0.74,4.901]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.68,0.72],[5.76,8.13,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-195-amsterdam",
  name: "Kerkstraat 195 (Amsterdam)",
  description: "Kerkstraat 195 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00339/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
