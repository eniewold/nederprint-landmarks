// Gravenstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175433",
  origin: [121316.81,487485.28],
  groundHeight: 44.74,
  groundSamplePoints: [[-1.341,5.041],[-0.48,5.262],[-2.202,4.82],[-1.602,6.058]],
  groundNapM: 1.75,
  parts: [
  {
    vertices: [
      [2.544,-3.497,-0.55],
      [-0.501,-4.184,-0.55],
      [-2.726,3.277,-0.55],
      [-2.348,3.386,-0.55],
      [-2.297,3.216,-0.55],
      [-0.478,3.741,-0.55],
      [-0.497,3.809,-0.55],
      [0.718,4.161,-0.55],
      [-2.228,1.607,-0.55],
      [1.093,2.585,-0.55],
      [-2.228,1.607,12.604],
      [-0.501,-4.184,12.579],
      [-0.497,3.809,10.198],
      [-0.478,3.741,10.302],
      [0.718,4.161,10.196],
      [1.093,2.585,12.573],
      [-2.297,3.216,10.305],
      [-2.348,3.386,10.043],
      [-2.726,3.277,10.043],
      [2.544,-3.497,12.55],
    ],
    faces: [
      [4,2,3],
      [5,6,7],
      [9,0,1],
      [2,4,8],
      [5,7,9],
      [5,8,4],
      [8,5,9],
      [8,9,1],
      [11,8,1],
      [8,11,10],
      [12,6,5],
      [5,13,12],
      [6,12,14],
      [14,7,6],
      [7,14,9],
      [15,9,14],
      [4,16,13],
      [13,5,4],
      [3,17,4],
      [16,4,17],
      [18,17,2],
      [3,2,17],
      [19,1,0],
      [1,19,11],
      [9,15,19],
      [19,0,9],
      [18,2,8],
      [8,10,18],
      [10,11,15],
      [19,15,11],
      [16,17,18],
      [14,12,13],
      [10,15,13],
      [16,18,10],
      [14,13,15],
      [13,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.716,4.175],[-2.728,3.292]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.93,0.72],[5.01,7.13,0.58],[8.03,10.16,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.8,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "gravenstraat-11-amsterdam",
  name: "Gravenstraat 11 (Amsterdam)",
  description: "Gravenstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003742?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
