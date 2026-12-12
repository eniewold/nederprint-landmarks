// Bloemgracht 197 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174643",
  origin: [120260.03,487432.51],
  groundHeight: 44.338,
  groundSamplePoints: [[-0.706,7.591],[-1.388,7.338],[-0.023,7.844],[-1.071,8.576]],
  groundNapM: 1.348,
  parts: [
  {
    vertices: [
      [4.242,-4.088,-0.55],
      [4.591,-5.025,-0.55],
      [4.406,-5.502,-0.55],
      [-4.657,-3.752,-0.55],
      [-4.724,-3.753,-0.55],
      [-2.817,4.42,-0.55],
      [-1.597,5.809,-0.55],
      [1.134,6.823,-0.55],
      [4.677,-2.732,-0.55],
      [3.627,-3.121,-0.55],
      [4.017,-4.171,-0.55],
      [-2.817,4.42,16.729],
      [-4.724,-3.753,16.719],
      [-4.657,-3.752,16.72],
      [-1.597,5.809,16.747],
      [1.134,6.823,16.791],
      [4.591,-5.025,16.883],
      [4.242,-4.088,16.875],
      [4.406,-5.502,16.881],
      [3.627,-3.121,16.861],
      [4.677,-2.732,16.878],
      [4.017,-4.171,16.871],
    ],
    faces: [
      [10,1,2],
      [3,4,5],
      [5,6,7],
      [7,8,9],
      [1,10,0],
      [9,3,5],
      [5,7,9],
      [3,10,2],
      [10,3,9],
      [12,5,4],
      [5,12,11],
      [12,4,3],
      [3,13,12],
      [11,6,5],
      [6,11,14],
      [6,14,7],
      [15,7,14],
      [0,17,1],
      [16,1,17],
      [1,16,18],
      [18,2,1],
      [19,9,8],
      [8,20,19],
      [13,3,2],
      [2,18,13],
      [9,19,10],
      [21,10,19],
      [10,21,0],
      [17,0,21],
      [7,15,8],
      [20,8,15],
      [16,17,21],
      [13,18,21],
      [11,12,13],
      [15,14,11],
      [19,20,15],
      [16,21,18],
      [15,11,19],
      [13,21,19],
      [13,19,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.129,6.832],[-2.821,4.429]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.67,0.72],[4.75,6.9,0.58],[7.8,9.96,0.58],[10.86,13.01,0.58],[13.91,16.07,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.71,
    sill: true,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-197-amsterdam",
  name: "Bloemgracht 197",
  description: "De gevel aan de waterzijde is circa 4,62 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01088/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
