// De Rijpgracht 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012137538",
  origin: [119203.95,487823.08],
  groundHeight: 43.488,
  groundSamplePoints: [[-1.423,6.481],[0.086,6.812],[-2.933,6.149],[-1.649,7.506]],
  groundNapM: 0.498,
  parts: [
  {
    vertices: [
      [-4.153,4.489,-0.55],
      [1.886,5.818,-0.55],
      [4.154,-4.496,-0.55],
      [-1.885,-5.825,-0.55],
      [3.259,-0.428,-0.55],
      [-2.783,-1.742,-0.55],
      [2.513,2.963,-0.55],
      [-3.537,1.688,-0.55],
      [1.886,5.818,13.085],
      [-4.153,4.489,13.125],
      [-3.537,1.688,16.811],
      [-2.783,-1.742,12.354],
      [-2.783,-1.742,14.368],
      [2.513,2.963,16.841],
      [-1.885,-5.825,12.211],
      [4.154,-4.496,12.172],
      [3.259,-0.428,12.314],
      [3.259,-0.428,14.426],
    ],
    faces: [
      [7,1,6],
      [4,2,3],
      [6,5,7],
      [1,7,0],
      [5,4,3],
      [4,5,6],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [11,7,5],
      [11,12,10],
      [7,11,10],
      [1,8,6],
      [13,6,8],
      [14,5,3],
      [5,14,11],
      [15,3,2],
      [3,15,14],
      [4,16,15],
      [15,2,4],
      [12,11,16],
      [16,17,12],
      [6,13,16],
      [16,4,6],
      [17,16,13],
      [9,10,8],
      [13,8,10],
      [14,15,16],
      [16,11,14],
      [10,12,13],
      [17,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.886,5.826],[-4.153,4.498]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,2.97,0.72],[4.16,6.37,0.65],[7.38,9.59,0.65],[10.6,12.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.72,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-25-amsterdam",
  name: "De Rijpgracht 25",
  description: "De gevel aan de waterzijde is circa 6,18 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00750/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
