// Langestraat 58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167934",
  origin: [121245.74,487886.25],
  groundHeight: 43.62,
  groundSamplePoints: [[-1.974,-3.353],[-4.899,-1.402],[0.95,-5.303],[-2.557,-4.226]],
  groundNapM: 0.63,
  parts: [
  {
    vertices: [
      [-7.072,1.658,-0.55],
      [-4.557,6.133,-0.55],
      [7.075,-1.742,-0.55],
      [4.625,-6.146,-0.55],
      [-5.758,3.996,-0.55],
      [5.844,-3.955,-0.55],
      [-4.557,6.133,11.037],
      [-5.758,3.996,14.502],
      [7.075,-1.742,10.801],
      [-7.072,1.658,10.43],
      [4.625,-6.146,10.577],
      [5.844,-3.955,14.38],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [6,1,4],
      [4,7,6],
      [1,6,8],
      [8,2,1],
      [9,4,0],
      [4,9,7],
      [9,0,3],
      [3,10,9],
      [2,8,5],
      [11,5,8],
      [5,11,10],
      [10,3,5],
      [6,7,11],
      [11,8,6],
      [10,11,7],
      [7,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.624,-6.131],[7.073,-1.726]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.72,3.26,0.548],[4.43,6.09,0.548],[6.99,8.64,0.548],[9.54,11.19,0.548]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.55,
    sill: true,
    ledge: 3.59,
    top: {"center":2.52,"width":3.96,"peak":15.72,"eave":11.4,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "langestraat-58-amsterdam",
  name: "Langestraat 58 (Amsterdam)",
  description: "Langestraat 58 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00995/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004126?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
