// Rapenburgerstraat 107 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248811",
  origin: [122316.01,486869.67],
  groundHeight: 45.313,
  groundSamplePoints: [[-3.814,5.836],[-5.275,4.863],[-2.354,6.81],[-4.397,6.71]],
  groundNapM: 2.323,
  parts: [
  {
    vertices: [
      [-0.233,6.446,-0.55],
      [-0.309,6.563,-0.55],
      [-0.143,6.673,-0.55],
      [5.973,-2.717,-0.55],
      [0.09,-6.548,-0.55],
      [-5.985,2.779,-0.55],
      [0.09,-6.548,13.435],
      [5.973,-2.717,13.592],
      [-0.309,6.563,13.52],
      [-0.233,6.446,13.521],
      [-0.143,6.673,13.525],
      [-5.985,2.779,13.368],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,2],
      [10,2,8],
      [5,11,0],
      [9,0,11],
      [11,5,4],
      [4,6,11],
      [2,10,3],
      [7,3,10],
      [11,6,9],
      [10,8,9],
      [7,9,6],
      [7,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.145,6.66],[-5.986,2.766]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.16,0.541],[4.35,6.46,0.541],[7.47,9.59,0.541],[10.6,12.72,0.541]],
    depth: 0.41,
    arch: 0,
    crown: 13.36,
    sill: false,
    ledge: 3.68,
  },
  {
    line: [[0.088,-6.561],[5.971,-2.731]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.17,0.541],[4.36,6.49,0.541],[7.5,9.64,0.541],[10.65,12.78,0.541]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburgerstraat-107-amsterdam",
  name: "Rapenburgerstraat 107 (Amsterdam)",
  description: "Rapenburgerstraat 107 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_00751/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004617?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
