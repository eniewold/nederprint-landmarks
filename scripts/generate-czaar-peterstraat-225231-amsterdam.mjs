// Czaar Peterstraat 225–231 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180819",
  origin: [123968.73,487174.99],
  groundHeight: 43.948,
  groundSamplePoints: [[4.028,-3.968],[3.275,-4.724],[4.782,-3.212],[4.772,-4.709]],
  groundNapM: 0.958,
  parts: [
  {
    vertices: [
      [1.565,-4.526,-0.55],
      [-4.802,1.908,-0.55],
      [-3.177,3.538,-0.55],
      [-2.474,2.827,-0.55],
      [-1.08,4.216,-0.55],
      [4.58,-1.501,-0.55],
      [-3.299,0.389,-0.55],
      [-0.68,3.812,-0.55],
      [1.77,1.336,-0.55],
      [-1.187,-1.745,-0.55],
      [-2.474,2.827,13.075],
      [-3.177,3.538,13.13],
      [-1.08,4.216,13.146],
      [-4.802,1.908,13.047],
      [1.565,-4.526,15.552],
      [4.58,-1.501,15.538],
      [-1.187,-1.745,17.333],
      [1.77,1.336,17.356],
      [-3.299,0.389,12.93],
      [-3.299,0.389,15.683],
      [-0.68,3.812,13.115],
      [-0.68,3.812,15.442],
    ],
    faces: [
      [9,5,0],
      [3,6,1],
      [1,2,3],
      [3,4,7],
      [5,9,8],
      [8,6,3],
      [8,3,7],
      [6,8,9],
      [2,11,10],
      [10,3,2],
      [3,10,4],
      [12,4,10],
      [13,2,1],
      [2,13,11],
      [5,15,0],
      [14,0,15],
      [14,9,0],
      [9,14,16],
      [8,17,15],
      [15,5,8],
      [18,1,6],
      [1,18,13],
      [18,6,9],
      [18,16,19],
      [16,18,9],
      [4,12,20],
      [20,7,4],
      [20,21,17],
      [8,7,20],
      [20,17,8],
      [21,20,18],
      [18,19,21],
      [14,15,16],
      [17,16,15],
      [16,17,19],
      [21,19,17],
      [11,13,10],
      [20,12,10],
      [18,10,13],
      [18,20,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.565,-4.527],[4.579,-1.503]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.5,6.48,0.58],[7.38,9.35,0.58],[10.25,12.23,0.58],[13.13,15.1,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.74,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-225231-amsterdam",
  name: "Czaar Peterstraat 225–231 (Amsterdam)",
  description: "Czaar Peterstraat 225–231 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track26_Sphere_00110/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
