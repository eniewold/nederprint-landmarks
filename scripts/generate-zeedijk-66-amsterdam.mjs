// Zeedijk 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182378",
  origin: [121865.2,487539.07],
  groundHeight: 44.001,
  groundSamplePoints: [[-0.849,4.939],[-4.601,-1.665]],
  groundNapM: 1.011,
  parts: [
  {
    vertices: [
      [-6.762,1.152,-0.55],
      [-4.361,5.533,-0.55],
      [6.838,-1.418,-0.55],
      [4.588,-5.433,-0.55],
      [3.238,0.817,-0.55],
      [0.223,-2.9,-0.55],
      [-4.361,5.533,16.403],
      [-6.762,1.152,16.512],
      [0.223,-2.9,13.644],
      [0.223,-2.9,16.527],
      [4.588,-5.433,13.6],
      [3.238,0.817,13.718],
      [3.238,0.817,16.425],
      [6.838,-1.418,13.679],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [6,1,0],
      [0,7,6],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [11,12,8],
      [9,8,12],
      [1,6,11],
      [11,4,1],
      [12,11,6],
      [2,13,10],
      [10,3,2],
      [4,11,13],
      [13,2,4],
      [7,9,6],
      [12,6,9],
      [8,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.361,5.529],[-6.761,1.149]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.11,0.72],[4.3,6.41,0.65],[7.42,9.52,0.65],[10.53,12.63,0.65],[13.64,15.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.39,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-66-amsterdam",
  name: "Zeedijk 66",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000299/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
