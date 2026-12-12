// Keizersgracht 200 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172311",
  origin: [120774.16,487443.46],
  groundHeight: 44.067,
  groundSamplePoints: [[3.925,0.901],[4.927,-0.25],[4.974,0.857],[4.881,-1.356]],
  groundNapM: 1.077,
  parts: [
  {
    vertices: [
      [2.438,-2.354,-0.55],
      [-2.664,-2.048,-0.55],
      [-2.398,2.374,-0.55],
      [2.624,2.072,-0.55],
      [2.577,0.95,-0.55],
      [-2.552,-0.178,-0.55],
      [2.577,0.95,12.998],
      [2.624,2.072,11.543],
      [2.577,0.95,16.22],
      [1.486,-0.176,14.376],
      [-2.552,-0.178,14.061],
      [-2.664,-2.048,11.128],
      [-2.398,2.374,10.757],
      [2.438,-2.354,11.045],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [3,7,4],
      [6,4,7],
      [8,6,9],
      [11,5,1],
      [5,11,10],
      [12,2,5],
      [5,10,12],
      [2,12,3],
      [7,3,12],
      [13,1,0],
      [1,13,11],
      [6,8,13],
      [0,4,13],
      [6,13,4],
      [7,12,9],
      [9,6,7],
      [10,9,12],
      [9,10,11],
      [13,8,9],
      [9,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.437,-2.363],[2.622,2.064]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,2.8,0.72],[3.88,5.18,0.58],[6.08,7.38,0.58],[8.28,9.59,0.58],[10.49,11.79,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.15,
    sill: true,
    ledge: 3.04,
    top: {"center":2.22,"width":3.35,"peak":14.94,"eave":12.0,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-200-amsterdam",
  name: "Keizersgracht 200",
  description: "De gevel aan de waterzijde is circa 4,43 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00675/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
