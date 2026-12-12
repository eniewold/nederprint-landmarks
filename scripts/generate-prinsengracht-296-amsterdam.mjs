// Prinsengracht 296 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173877",
  origin: [120612.3,487019.44],
  groundHeight: 43.979,
  groundSamplePoints: [[8.059,2.957],[8.085,4.233],[8.033,1.681],[9.109,2.936]],
  groundNapM: 0.989,
  parts: [
  {
    vertices: [
      [6.597,5.283,-0.55],
      [6.986,5.461,-0.55],
      [6.659,0.448,-0.55],
      [-5.919,-5.151,-0.55],
      [-7.923,-1.283,-0.55],
      [6.735,5.539,-0.55],
      [6.723,1.43,-0.55],
      [-7.085,-2.901,-0.55],
      [-5.919,-5.151,8.966],
      [6.659,0.448,9.092],
      [6.723,1.43,10.206],
      [-7.923,-1.283,10.339],
      [-7.085,-2.901,12.191],
      [6.986,5.461,10.074],
      [6.597,5.283,10.595],
      [6.735,5.539,10.42],
      [5.158,2.632,12.409],
    ],
    faces: [
      [0,1,6],
      [7,2,3],
      [6,4,0],
      [4,5,0],
      [4,2,7],
      [2,4,6],
      [8,3,2],
      [2,9,8],
      [6,10,9],
      [9,2,6],
      [11,4,7],
      [7,12,11],
      [8,7,3],
      [7,8,12],
      [1,13,6],
      [10,6,13],
      [5,15,0],
      [14,0,15],
      [0,14,13],
      [13,1,0],
      [4,11,5],
      [15,5,11],
      [16,8,9],
      [9,10,16],
      [8,16,12],
      [16,10,14],
      [13,14,10],
      [16,14,11],
      [11,12,16],
      [15,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.657,0.433],[6.989,5.519]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.81,0.72],[4.89,6.92,0.58],[7.82,9.86,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.5,
    sill: true,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-296-amsterdam",
  name: "Prinsengracht 296",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02314/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
