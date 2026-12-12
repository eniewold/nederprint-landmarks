// Nicolaas Witsenkade 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180223",
  origin: [121514.53,485722.52],
  groundHeight: 43.615,
  groundSamplePoints: [[-0.987,-8.509],[0.625,-8.69],[-2.6,-8.328],[-1.104,-9.553]],
  groundNapM: 0.625,
  parts: [
  {
    vertices: [
      [2.388,-7.527,-0.55],
      [-4.062,-6.803,-0.55],
      [-2.66,6.813,-0.55],
      [1.409,6.395,-0.55],
      [1.593,8.184,-0.55],
      [3.979,7.938,-0.55],
      [1.436,6.657,-0.55],
      [3.88,6.97,-0.55],
      [-4.062,-6.803,15.787],
      [2.388,-7.527,15.801],
      [1.593,8.184,4.705],
      [1.436,6.657,5.082],
      [3.88,6.97,4.867],
      [3.979,7.938,4.629],
      [1.409,6.395,15.368],
      [-2.66,6.813,15.36],
      [1.436,6.657,15.36],
      [3.88,6.97,15.347],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [3,7,0],
      [1,3,0],
      [4,7,6],
      [6,7,3],
      [8,1,0],
      [0,9,8],
      [10,4,6],
      [6,11,10],
      [5,13,7],
      [12,7,13],
      [4,10,13],
      [13,5,4],
      [2,15,3],
      [14,3,15],
      [11,6,3],
      [11,14,16],
      [14,11,3],
      [15,2,1],
      [1,8,15],
      [12,17,9],
      [0,7,12],
      [12,9,0],
      [11,16,17],
      [17,12,11],
      [8,9,14],
      [14,15,8],
      [17,16,14],
      [17,14,9],
      [13,10,12],
      [11,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.062,-6.806],[2.388,-7.529]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.42,0.72],[4.5,6.48,0.58],[7.38,9.35,0.58],[10.25,12.23,0.58],[13.13,15.1,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.74,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-25-amsterdam",
  name: "Nicolaas Witsenkade 25",
  description: "De gevel aan de waterzijde is circa 6,49 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00839/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
