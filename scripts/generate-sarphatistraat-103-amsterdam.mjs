// Sarphatistraat 103 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181020",
  origin: [122480.71,486093.14],
  groundHeight: 44.322,
  groundSamplePoints: [[2.974,-8.97],[4.626,-8.416],[1.321,-9.525],[3.308,-9.966]],
  groundNapM: 1.332,
  parts: [
  {
    vertices: [
      [-0.764,-8.796,-0.55],
      [-5.066,4.223,-0.55],
      [-5.872,6.59,-0.55],
      [0.76,8.78,-0.55],
      [5.846,-6.577,-0.55],
      [1.332,7.052,-0.55],
      [-5.229,4.703,-0.55],
      [-5.066,4.223,15.164],
      [-0.764,-8.796,15.36],
      [5.846,-6.577,15.334],
      [-5.872,6.59,3.002],
      [-5.229,4.703,2.952],
      [0.76,8.78,2.983],
      [-5.229,4.703,15.157],
      [1.332,7.052,2.937],
      [1.332,7.052,15.13],
    ],
    faces: [
      [1,4,0],
      [5,2,3],
      [4,1,5],
      [2,5,6],
      [6,5,1],
      [7,1,0],
      [0,8,7],
      [9,0,4],
      [0,9,8],
      [11,2,6],
      [2,11,10],
      [2,10,12],
      [12,3,2],
      [11,6,1],
      [11,7,13],
      [7,11,1],
      [3,12,14],
      [14,5,3],
      [14,15,9],
      [4,5,14],
      [14,9,4],
      [11,13,15],
      [15,14,11],
      [8,9,7],
      [15,13,7],
      [15,7,9],
      [12,10,14],
      [11,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.761,-8.8],[5.849,-6.581]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.89,0.537],[4.08,5.97,0.537],[6.98,8.86,0.537],[9.87,11.76,0.537],[12.77,14.65,0.537]],
    depth: 0.41,
    arch: 0,
    crown: 15.29,
    sill: false,
    ledge: 3.41,
  },
  {
    line: [[0.763,8.777],[-5.868,6.586]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.3,0.692]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sarphatistraat-103-amsterdam",
  name: "Sarphatistraat 103 (Amsterdam)",
  description: "Sarphatistraat 103 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02764/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004461?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
