// Pand 12176738 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176738",
  origin: [120854.96,487115.54],
  groundHeight: 43.805,
  groundSamplePoints: [[-2.496,0.167],[-2.36,2.225],[-2.632,-1.89],[-3.544,0.236]],
  groundNapM: 0.815,
  parts: [
  {
    vertices: [
      [1.663,1.511,-0.55],
      [1.451,-1.683,-0.55],
      [0.526,-2.202,-0.55],
      [0.398,-4.142,-0.55],
      [-1.42,-4.021,-0.55],
      [-0.877,4.209,-0.55],
      [0.943,4.089,-0.55],
      [0.814,2.149,-0.55],
      [1.592,0.446,-0.55],
      [-1.017,2.084,-0.55],
      [1.451,-1.683,4.166],
      [1.592,0.446,4.349],
      [1.592,0.446,4.606],
      [-1.42,-4.021,4.051],
      [0.398,-4.142,3.779],
      [0.526,-2.202,4.179],
      [0.814,2.149,4.15],
      [0.943,4.089,3.836],
      [-0.877,4.209,3.974],
      [-1.017,2.084,4.318],
      [-1.017,2.084,5.312],
      [1.663,1.511,4.177],
    ],
    faces: [
      [7,0,8],
      [8,1,2],
      [2,3,4],
      [7,5,6],
      [9,8,2],
      [2,4,9],
      [5,7,9],
      [8,9,7],
      [11,12,10],
      [1,8,10],
      [11,10,8],
      [14,4,3],
      [4,14,13],
      [2,15,14],
      [14,3,2],
      [6,17,7],
      [16,7,17],
      [5,18,17],
      [17,6,5],
      [10,2,1],
      [2,10,15],
      [18,5,9],
      [9,19,18],
      [13,9,4],
      [19,13,20],
      [9,13,19],
      [0,21,8],
      [11,8,21],
      [7,16,0],
      [21,0,16],
      [19,20,12],
      [12,11,19],
      [15,10,12],
      [13,14,15],
      [12,20,15],
      [13,15,20],
      [17,18,16],
      [11,21,16],
      [19,16,18],
      [19,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.877,4.193],[-1.421,-4.037]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.45,0.617]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176738-amsterdam",
  name: "Pand 12176738 (Amsterdam)",
  description: "Pand 12176738 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
