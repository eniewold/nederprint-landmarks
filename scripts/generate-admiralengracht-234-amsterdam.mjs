// Admiralengracht 234 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100276",
  origin: [118851.63,487413.27],
  groundHeight: 43.534,
  groundSamplePoints: [[-6.672,-1.201],[-6.395,-2.741],[-6.949,0.34],[-7.705,-1.386]],
  groundNapM: 0.544,
  parts: [
  {
    vertices: [
      [5.891,-2.131,-0.55],
      [-4.789,-4.05,-0.55],
      [-5.897,2.11,-0.55],
      [4.782,4.029,-0.55],
      [1.838,3.5,-0.55],
      [2.862,-2.675,-0.55],
      [0.291,-3.137,-0.55],
      [-1.988,-3.547,-0.55],
      [-3.142,2.605,-0.55],
      [-0.907,3.007,-0.55],
      [-5.897,2.11,14.195],
      [-4.789,-4.05,14.14],
      [-3.142,2.605,17.348],
      [5.891,-2.131,12.221],
      [4.782,4.029,12.24],
      [-1.988,-3.547,17.346],
      [2.862,-2.675,14.521],
      [2.862,-2.675,12.339],
      [1.838,3.5,12.354],
      [1.838,3.5,14.562],
      [-0.907,3.007,14.745],
      [0.291,-3.137,14.693],
    ],
    faces: [
      [4,3,0],
      [8,7,1],
      [1,2,8],
      [6,4,5],
      [4,0,5],
      [9,7,8],
      [4,6,9],
      [7,9,6],
      [11,2,1],
      [2,11,10],
      [2,10,8],
      [12,8,10],
      [3,14,13],
      [13,0,3],
      [11,1,7],
      [7,15,11],
      [18,19,16],
      [16,17,18],
      [13,5,0],
      [5,13,17],
      [8,12,20],
      [20,9,8],
      [9,20,18],
      [18,4,9],
      [19,18,20],
      [4,18,14],
      [14,3,4],
      [21,7,6],
      [7,21,15],
      [17,6,5],
      [17,16,21],
      [6,17,21],
      [15,12,10],
      [10,11,15],
      [17,13,18],
      [14,18,13],
      [20,12,21],
      [15,21,12],
      [19,20,21],
      [21,16,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.897,2.119],[-4.789,-4.042]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.74,0.65],[6.75,8.51,0.65],[9.52,11.29,0.65],[12.3,14.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.71,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-234-amsterdam",
  name: "Admiralengracht 234",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00236/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
