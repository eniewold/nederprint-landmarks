// Admiralengracht 101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120730",
  origin: [118884.55,486827.68],
  groundHeight: 43.496,
  groundSamplePoints: [[6.746,1.181],[6.473,2.745],[7.02,-0.383],[7.781,1.362]],
  groundNapM: 0.506,
  parts: [
  {
    vertices: [
      [-5.966,2.174,-0.55],
      [4.869,4.067,-0.55],
      [5.963,-2.188,-0.55],
      [-4.873,-4.084,-0.55],
      [-1.033,-3.411,-0.55],
      [-2.126,2.844,-0.55],
      [1.213,3.427,-0.55],
      [2.351,3.626,-0.55],
      [3.494,-2.62,-0.55],
      [2.383,-2.814,-0.55],
      [4.869,4.067,12.708],
      [2.351,3.626,16.926],
      [1.213,3.427,15.078],
      [5.963,-2.188,12.808],
      [-5.966,2.174,12.523],
      [-4.873,-4.084,12.427],
      [-2.126,2.844,15.01],
      [-2.126,2.844,12.664],
      [-1.033,-3.411,12.569],
      [-1.033,-3.411,15.068],
      [2.383,-2.814,15.137],
      [3.494,-2.62,16.942],
    ],
    faces: [
      [4,3,0],
      [1,8,7],
      [8,1,2],
      [6,4,5],
      [5,4,0],
      [9,7,8],
      [4,6,9],
      [7,9,6],
      [7,11,10],
      [10,1,7],
      [6,12,7],
      [11,7,12],
      [1,10,2],
      [13,2,10],
      [15,0,3],
      [0,15,14],
      [19,17,18],
      [17,19,16],
      [17,16,12],
      [6,5,17],
      [17,12,6],
      [20,9,8],
      [8,21,20],
      [13,8,2],
      [8,13,21],
      [0,14,5],
      [17,5,14],
      [15,3,4],
      [4,18,15],
      [18,4,9],
      [18,20,19],
      [20,18,9],
      [12,21,11],
      [21,12,20],
      [10,11,13],
      [21,13,11],
      [17,14,18],
      [15,18,14],
      [12,16,19],
      [19,20,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.963,-2.179],[4.87,4.076]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.93,0.72],[4.12,6.28,0.65],[7.29,9.46,0.65],[10.47,12.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.56,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-101-amsterdam",
  name: "Admiralengracht 101",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00678/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
