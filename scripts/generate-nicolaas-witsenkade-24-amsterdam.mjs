// Nicolaas Witsenkade 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180224",
  origin: [121508.09,485723.19],
  groundHeight: 43.616,
  groundSamplePoints: [[-0.961,-8.504],[0.643,-8.662],[-2.564,-8.347],[-1.064,-9.55]],
  groundNapM: 0.626,
  parts: [
  {
    vertices: [
      [2.378,-7.473,-0.55],
      [-4.036,-6.844,-0.55],
      [-2.631,6.803,-0.55],
      [1.393,6.389,-0.55],
      [1.576,8.178,-0.55],
      [3.964,7.932,-0.55],
      [1.441,6.86,-0.55],
      [3.813,6.469,-0.55],
      [-4.036,-6.844,15.72],
      [2.378,-7.473,15.752],
      [3.813,6.469,4.961],
      [3.964,7.932,4.853],
      [1.576,8.178,4.764],
      [1.393,6.389,15.315],
      [-2.631,6.803,15.294],
      [3.813,6.469,15.317],
      [3.651,6.474,4.956],
      [3.651,6.474,15.317],
      [1.786,7.146,4.849],
      [1.786,7.146,15.292],
      [1.441,6.86,4.86],
      [1.441,6.86,15.3],
    ],
    faces: [
      [5,6,4],
      [6,5,7],
      [3,0,1],
      [1,2,3],
      [6,7,3],
      [0,3,7],
      [8,1,0],
      [0,9,8],
      [5,11,7],
      [10,7,11],
      [4,12,5],
      [11,5,12],
      [2,14,3],
      [13,3,14],
      [14,2,1],
      [1,8,14],
      [10,15,9],
      [0,7,10],
      [10,9,0],
      [16,17,10],
      [15,10,17],
      [18,19,16],
      [17,16,19],
      [12,4,6],
      [6,20,12],
      [20,21,19],
      [19,18,20],
      [20,6,3],
      [20,13,21],
      [13,20,3],
      [10,11,16],
      [18,16,11],
      [12,20,18],
      [12,18,11],
      [17,19,13],
      [9,15,17],
      [14,8,13],
      [21,13,19],
      [9,13,8],
      [9,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.036,-6.846],[2.378,-7.476]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.41,0.72],[4.49,6.45,0.58],[7.35,9.31,0.58],[10.21,12.18,0.58],[13.08,15.04,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.68,
    sill: true,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-24-amsterdam",
  name: "Nicolaas Witsenkade 24",
  description: "De gevel aan de waterzijde is circa 6,44 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00838/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
