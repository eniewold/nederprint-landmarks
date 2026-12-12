// Geldersekade 107 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182473",
  origin: [121923.01,487399.5],
  groundHeight: 44.893,
  groundSamplePoints: [[-6.374,5.132],[-5.858,6.9],[-6.89,3.365],[-7.382,5.427]],
  groundNapM: 1.903,
  parts: [
  {
    vertices: [
      [-5.511,-1.07,-0.55],
      [-5.533,-0.309,-0.55],
      [-5.037,0.248,-0.55],
      [-6.11,1.223,-0.55],
      [-4.046,8.292,-0.55],
      [7.623,-2.387,-0.55],
      [3.219,-7.243,-0.55],
      [-2.002,-2.506,-0.55],
      [-2.871,-3.463,-0.55],
      [-5.364,3.779,-0.55],
      [5.01,-5.267,-0.55],
      [-6.11,1.223,14.359],
      [-5.037,0.248,14.288],
      [-5.364,3.779,18.358],
      [-5.511,-1.07,12.133],
      [-2.871,-3.463,11.964],
      [3.219,-7.243,13.757],
      [5.01,-5.267,18.148],
      [-2.002,-2.506,14.094],
      [7.623,-2.387,12.535],
      [-4.046,8.292,12.227],
      [-5.533,-0.309,13.062],
    ],
    faces: [
      [0,1,2],
      [2,3,9],
      [7,4,5],
      [10,6,7],
      [7,8,0],
      [4,7,9],
      [5,10,7],
      [7,0,2],
      [9,7,2],
      [12,3,2],
      [3,12,11],
      [11,9,3],
      [9,11,13],
      [15,0,8],
      [0,15,14],
      [10,17,16],
      [16,6,10],
      [16,7,6],
      [7,16,18],
      [4,20,5],
      [19,5,20],
      [7,18,15],
      [15,8,7],
      [5,19,10],
      [17,10,19],
      [20,4,9],
      [9,13,20],
      [21,2,1],
      [2,21,12],
      [14,1,0],
      [1,14,21],
      [12,13,11],
      [15,21,14],
      [12,15,18],
      [18,16,17],
      [18,13,12],
      [15,12,21],
      [13,18,17],
      [19,20,17],
      [13,17,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.046,8.289],[-6.11,1.219]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.7,0.72],[4.78,6.88,0.58],[7.78,9.89,0.58],[10.79,12.89,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 13.53,
    sill: false,
    ledge: 4.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-107-amsterdam",
  name: "Geldersekade 107",
  description: "De gevel aan de waterzijde is circa 7,37 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03670/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
