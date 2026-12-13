// Nieuwe Leliestraat 83 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170046",
  origin: [120517.95,487600.46],
  groundHeight: 43.617,
  groundSamplePoints: [[3.795,1.443],[4.785,-1.301],[2.804,4.187],[4.783,1.799]],
  groundNapM: 0.627,
  parts: [
  {
    vertices: [
      [0.7,6.042,-0.55],
      [4.509,-4.513,-0.55],
      [-0.564,-6.441,-0.55],
      [-4.504,4.44,-0.55],
      [-1.4,5.684,-0.55],
      [-1.366,5.582,-0.55],
      [2.319,-5.345,-0.55],
      [2.319,-5.345,12.314],
      [4.509,-4.513,8.139],
      [-1.4,5.684,12.126],
      [-4.504,4.44,6.738],
      [-0.564,-6.441,7.34],
      [-1.366,5.582,12.128],
      [0.7,6.042,8.381],
    ],
    faces: [
      [0,1,6],
      [6,2,3],
      [3,4,5],
      [5,0,6],
      [6,3,5],
      [8,6,1],
      [6,8,7],
      [3,10,4],
      [9,4,10],
      [10,3,2],
      [2,11,10],
      [11,2,6],
      [6,7,11],
      [4,9,5],
      [12,5,9],
      [5,12,13],
      [13,0,5],
      [0,13,8],
      [8,1,0],
      [12,9,10],
      [10,11,7],
      [7,12,10],
      [12,7,8],
      [8,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.544,6.473],[-4.508,4.45]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.61,0.588],[3.8,5.31,0.588],[6.32,7.83,0.588]],
    depth: 0.26,
    arch: 0,
    crown: 8.47,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.506,-4.504],[0.544,6.473]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.82,0.564],[4.01,5.72,0.564],[6.73,8.45,0.564]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-83-amsterdam",
  name: "Nieuwe Leliestraat 83 (Amsterdam)",
  description: "Nieuwe Leliestraat 83 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00077/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
