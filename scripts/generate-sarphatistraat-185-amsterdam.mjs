// Sarphatistraat 185 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181465",
  origin: [122796.39,486196.71],
  groundHeight: 43.382,
  groundSamplePoints: [[-2.551,7.885],[-1.017,8.391],[-4.086,7.38],[-2.88,8.883]],
  groundNapM: 0.392,
  parts: [
  {
    vertices: [
      [1.654,-6.394,-0.55],
      [1.9,-7.138,-0.55],
      [-0.721,-8.002,-0.55],
      [-5.2,5.591,-0.55],
      [0.938,7.614,-0.55],
      [5.171,-5.235,-0.55],
      [-4.837,4.487,-0.55],
      [1.241,6.692,-0.55],
      [1.9,-7.138,18.162],
      [1.654,-6.394,18.153],
      [-0.721,-8.002,18.189],
      [-5.2,5.591,15.101],
      [-4.837,4.487,15.079],
      [1.241,6.692,17.978],
      [1.241,6.692,14.973],
      [-4.837,4.487,18.044],
      [5.171,-5.235,18.117],
      [0.938,7.614,14.991],
    ],
    faces: [
      [7,3,4],
      [7,5,0],
      [0,1,2],
      [3,7,6],
      [6,7,0],
      [6,0,2],
      [0,9,1],
      [8,1,9],
      [8,2,1],
      [2,8,10],
      [12,3,6],
      [3,12,11],
      [12,15,13],
      [13,14,12],
      [16,0,5],
      [0,16,9],
      [3,11,17],
      [17,4,3],
      [4,17,14],
      [14,7,4],
      [12,6,2],
      [12,10,15],
      [10,12,2],
      [14,13,16],
      [5,7,14],
      [14,16,5],
      [11,12,14],
      [14,17,11],
      [10,8,9],
      [13,15,9],
      [9,16,13],
      [10,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.657,-6.394],[5.173,-5.234]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.86,0.72],[4.05,5.92,0.65],[6.93,8.8,0.65],[9.81,11.68,0.65],[12.69,14.56,0.65],[15.57,17.44,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 18.08,
    sill: false,
    ledge: 3.38,
  },
  {
    line: [[0.94,7.614],[-5.198,5.592]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.83,0.663],[4.02,5.84,0.65],[6.85,8.67,0.65],[9.68,11.5,0.65],[12.51,14.33,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sarphatistraat-185-amsterdam",
  name: "Sarphatistraat 185 (Amsterdam)",
  description: "Sarphatistraat 185 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00182/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004461?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
