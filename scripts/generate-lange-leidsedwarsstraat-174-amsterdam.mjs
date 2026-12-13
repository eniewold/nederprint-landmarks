// Lange Leidsedwarsstraat 174 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172911",
  origin: [120859.4,486228.64],
  groundHeight: 44.289,
  groundSamplePoints: [[6.197,5.671],[5.597,6.35],[6.796,4.991],[5.409,4.976]],
  groundNapM: 1.299,
  parts: [
  {
    vertices: [
      [3.198,5.435,-0.55],
      [5.595,2.718,-0.55],
      [-4.295,-6.101,-0.55],
      [-5.573,-4.671,-0.55],
      [-3.217,-2.57,-0.55],
      [-4.351,-1.299,-0.55],
      [-3.614,-5.494,-0.55],
      [-4.949,-4.115,-0.55],
      [5.595,2.718,12.825],
      [3.198,5.435,12.714],
      [-4.351,-1.299,12.876],
      [-3.217,-2.57,12.928],
      [-4.295,-6.101,11.21],
      [-3.614,-5.494,13.023],
      [-4.949,-4.115,12.965],
      [-5.573,-4.671,11.304],
    ],
    faces: [
      [4,1,6],
      [7,2,3],
      [4,5,0],
      [2,7,6],
      [1,4,0],
      [6,7,4],
      [0,9,1],
      [8,1,9],
      [5,10,9],
      [9,0,5],
      [10,5,4],
      [4,11,10],
      [12,2,6],
      [6,13,12],
      [7,14,11],
      [11,4,7],
      [12,3,2],
      [3,12,15],
      [8,6,1],
      [6,8,13],
      [3,15,7],
      [14,7,15],
      [11,14,13],
      [9,10,11],
      [13,8,11],
      [9,11,8],
      [13,15,12],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.596,2.724],[3.198,5.442]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.52,6.43,0.58],[7.33,9.25,0.58],[10.15,12.07,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.71,
    sill: true,
    ledge: 3.96,
  },
  {
    line: [[-3.216,-2.563],[-5.572,-4.665]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.47,0.72],[4.55,6.49,0.58],[7.39,9.33,0.58],[10.23,12.18,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-174-amsterdam",
  name: "Lange Leidsedwarsstraat 174 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 174 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01313/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
