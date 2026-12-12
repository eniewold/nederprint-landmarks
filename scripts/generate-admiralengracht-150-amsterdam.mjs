// Admiralengracht 150 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012139260",
  origin: [118923.62,487009.58],
  groundHeight: 43.565,
  groundSamplePoints: [[-6.276,-1.135],[-5.991,-2.734],[-6.562,0.465],[-7.31,-1.319]],
  groundNapM: 0.575,
  parts: [
  {
    vertices: [
      [-5.518,2.295,-0.55],
      [4.361,4.081,-0.55],
      [5.517,-2.314,-0.55],
      [-4.376,-4.104,-0.55],
      [0.61,3.403,-0.55],
      [1.155,-3.104,-0.55],
      [4.361,4.081,12.504],
      [0.61,3.403,12.61],
      [5.517,-2.314,12.399],
      [0.61,3.403,15.064],
      [-5.518,2.295,15.241],
      [1.155,-3.104,15.062],
      [1.155,-3.104,12.523],
      [-4.376,-4.104,15.221],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,10,7],
      [7,4,0],
      [9,7,10],
      [7,9,11],
      [11,12,7],
      [13,0,3],
      [0,13,10],
      [8,5,2],
      [5,8,12],
      [12,3,5],
      [12,11,13],
      [3,12,13],
      [6,7,8],
      [12,8,7],
      [9,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.518,2.302],[-4.377,-4.097]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.61,2.95,0.72],[4.29,6.15,0.65],[7.13,8.99,0.65],[9.9,11.76,0.65],[12.63,14.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.18,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-150-amsterdam",
  name: "Admiralengracht 150",
  description: "De gevel aan de waterzijde is circa 6,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01235/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
