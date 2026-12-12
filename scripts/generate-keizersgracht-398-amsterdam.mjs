// Keizersgracht 398 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174950",
  origin: [120736.2,486906.02],
  groundHeight: 44.364,
  groundSamplePoints: [[8.039,-0.457],[8.058,0.416],[8.02,-1.33],[9.089,-0.48]],
  groundNapM: 1.374,
  parts: [
  {
    vertices: [
      [6.653,-2.157,-0.55],
      [-6.799,-1.299,-0.55],
      [-6.576,2.184,-0.55],
      [6.729,1.334,-0.55],
      [-3.305,-1.522,-0.55],
      [-5.761,-1.365,-0.55],
      [-5.53,2.118,-0.55],
      [-4.234,2.035,-0.55],
      [-4.234,2.035,3.393],
      [-5.53,2.118,3.565],
      [6.729,1.334,12.467],
      [-4.234,2.035,12.404],
      [-6.576,2.184,7.338],
      [-6.799,-1.299,7.38],
      [-5.761,-1.365,3.761],
      [-5.761,-1.365,7.567],
      [6.653,-2.157,12.492],
      [-3.305,-1.522,3.434],
      [-4.186,1.338,3.419],
      [-4.186,1.338,12.409],
      [-5.53,2.118,7.527],
      [-3.305,-1.522,12.435],
    ],
    faces: [
      [6,5,2],
      [5,1,2],
      [3,4,7],
      [4,3,0],
      [7,5,6],
      [5,7,4],
      [6,9,8],
      [8,7,6],
      [8,11,10],
      [3,7,8],
      [8,10,3],
      [12,2,1],
      [1,13,12],
      [14,1,5],
      [14,15,13],
      [1,14,13],
      [3,10,0],
      [16,0,10],
      [17,5,4],
      [5,17,14],
      [11,8,18],
      [18,19,11],
      [2,12,9],
      [9,6,2],
      [20,9,12],
      [9,20,14],
      [15,14,20],
      [19,18,17],
      [17,21,19],
      [17,4,0],
      [17,16,21],
      [16,17,0],
      [12,13,15],
      [15,20,12],
      [9,14,18],
      [18,8,9],
      [17,18,14],
      [11,19,10],
      [16,10,21],
      [19,21,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.651,-2.173],[6.728,1.319]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.93,0.72],[4.12,6.0,0.65],[7.01,8.9,0.65],[9.91,11.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.43,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-398-amsterdam",
  name: "Keizersgracht 398",
  description: "De gevel aan de waterzijde is circa 3,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00783/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
