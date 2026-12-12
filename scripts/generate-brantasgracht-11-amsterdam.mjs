// Brantasgracht 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140580",
  origin: [123558.57,488022.2],
  groundHeight: 43.74,
  groundSamplePoints: [[-6.081,1.78],[-6.396,0.704],[-5.766,2.855],[-7.088,2.075]],
  groundNapM: 0.75,
  parts: [
  {
    vertices: [
      [-4.873,-0.902,-0.55],
      [-4.415,0.544,-0.55],
      [-4.966,0.776,-0.55],
      [-4.152,3.558,-0.55],
      [5.41,0.754,-0.55],
      [4.149,-3.547,-0.55],
      [-0.327,2.436,-0.55],
      [-1.92,-1.768,-0.55],
      [4.149,-3.547,16.288],
      [5.41,0.754,16.298],
      [-4.152,3.558,13.496],
      [-4.966,0.776,13.513],
      [-4.415,0.544,13.525],
      [-1.92,-1.768,16.368],
      [-1.92,-1.768,13.592],
      [-4.873,-0.902,13.534],
      [-0.327,2.436,13.572],
      [-0.327,2.436,16.374],
    ],
    faces: [
      [6,4,5],
      [1,7,0],
      [1,2,3],
      [7,6,5],
      [6,7,1],
      [6,1,3],
      [4,9,8],
      [8,5,4],
      [10,3,2],
      [2,11,10],
      [11,2,1],
      [1,12,11],
      [14,7,5],
      [14,8,13],
      [8,14,5],
      [12,1,0],
      [0,15,12],
      [3,10,6],
      [16,6,10],
      [15,0,7],
      [7,14,15],
      [17,16,14],
      [14,13,17],
      [16,17,9],
      [4,6,16],
      [16,9,4],
      [12,15,14],
      [10,11,12],
      [14,16,12],
      [10,12,16],
      [13,8,17],
      [9,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.155,3.551],[-5.415,-0.751]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.52,0.65],[7.53,9.68,0.65],[10.69,12.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.47,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-11-amsterdam",
  name: "Brantasgracht 11",
  description: "De gevel aan de waterzijde is circa 4,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02571/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
