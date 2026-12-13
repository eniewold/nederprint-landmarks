// Warmoesstraat 55 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178546",
  origin: [121701.02,487602.11],
  groundHeight: 45.077,
  groundSamplePoints: [[-4.421,2.977],[-4.885,2.444],[-3.957,3.509],[-5.212,3.667]],
  groundNapM: 2.087,
  parts: [
  {
    vertices: [
      [1.672,-1.627,-0.55],
      [1.011,-2.412,-0.55],
      [-4.331,1.028,-0.55],
      [-4.215,1.161,-0.55],
      [-4.14,1.095,-0.55],
      [-2.497,2.98,-0.55],
      [-2.573,3.044,-0.55],
      [-2.474,3.157,-0.55],
      [4.58,-1.386,-0.55],
      [3.613,-2.878,-0.55],
      [-2.497,2.98,11.119],
      [-4.14,1.095,11.206],
      [-2.573,3.044,11.119],
      [-2.474,3.157,11.113],
      [4.58,-1.386,11.143],
      [1.011,-2.412,11.233],
      [1.672,-1.627,11.198],
      [-4.215,1.161,11.205],
      [-4.331,1.028,11.211],
      [3.613,-2.878,11.206],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [0,8,9],
      [1,4,0],
      [0,7,8],
      [0,4,5],
      [7,0,5],
      [10,5,4],
      [4,11,10],
      [12,6,5],
      [5,10,12],
      [13,7,6],
      [6,12,13],
      [7,13,8],
      [14,8,13],
      [0,16,1],
      [15,1,16],
      [3,17,4],
      [11,4,17],
      [17,3,2],
      [2,18,17],
      [18,2,1],
      [1,15,18],
      [8,14,9],
      [19,9,14],
      [16,0,9],
      [9,19,16],
      [18,15,11],
      [11,17,18],
      [13,12,10],
      [19,14,16],
      [16,11,15],
      [14,13,16],
      [10,11,16],
      [10,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.475,3.154],[-4.331,1.025]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.46,3.98,0.72],[4.86,7.07,0.58],[7.97,10.18,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.1,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-55-12178546-amsterdam",
  name: "Warmoesstraat 55 (Amsterdam)",
  description: "Warmoesstraat 55 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01810/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
