// Eerste Rozendwarsstraat 7–9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169028",
  origin: [120498.74,487351.8],
  groundHeight: 43.641,
  groundSamplePoints: [[7.182,2.894],[6.267,5.082],[8.097,0.707],[8.151,3.3]],
  groundNapM: 0.651,
  parts: [
  {
    vertices: [
      [7.767,-2.014,-0.55],
      [-4.184,-6.744,-0.55],
      [-7.731,1.985,-0.55],
      [4.108,6.735,-0.55],
      [-6.11,2.636,-0.55],
      [-2.561,-6.101,-0.55],
      [4.108,6.735,11.057],
      [-6.11,2.636,8.926],
      [-6.11,2.636,11.021],
      [-2.561,-6.101,8.912],
      [-2.561,-6.101,11.026],
      [-7.731,1.985,8.186],
      [-4.184,-6.744,8.172],
      [7.767,-2.014,11.061],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [10,7,9],
      [7,10,8],
      [12,2,1],
      [2,12,11],
      [2,11,4],
      [7,4,11],
      [3,6,0],
      [13,0,6],
      [12,1,5],
      [5,9,12],
      [9,5,0],
      [9,13,10],
      [13,9,0],
      [7,11,12],
      [12,9,7],
      [6,8,10],
      [10,13,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.731,1.998],[-4.184,-6.731]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.57,0.67],[3.76,5.24,0.65],[6.25,7.72,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.36,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[7.766,-2.001],[4.107,6.748]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.57,0.672],[3.76,5.29,0.65],[6.3,7.84,0.65],[8.85,10.38,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-rozendwarsstraat-79-amsterdam",
  name: "Eerste Rozendwarsstraat 7–9 (Amsterdam)",
  description: "Eerste Rozendwarsstraat 7–9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track23_Sphere_00021/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
