// Houtmankade 75 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172636",
  origin: [120791.45,488975.87],
  groundHeight: 44.168,
  groundSamplePoints: [[-7.01,2.211],[-6.609,3.482],[-7.41,0.94],[-8.011,2.526]],
  groundNapM: 1.178,
  parts: [
  {
    vertices: [
      [-4.921,4.35,-0.55],
      [6.525,0.745,-0.55],
      [4.924,-4.336,-0.55],
      [-6.522,-0.734,-0.55],
      [4.47,-4.193,-0.55],
      [-6.088,-0.87,-0.55],
      [-4.793,4.31,-0.55],
      [6.146,0.864,-0.55],
      [-4.921,4.35,14.683],
      [-6.522,-0.734,14.521],
      [6.525,0.745,14.334],
      [6.146,0.864,14.871],
      [-4.793,4.31,14.834],
      [-6.088,-0.87,14.733],
      [-6.088,-0.87,15.037],
      [4.47,-4.193,14.783],
      [-5.479,0.176,15.376],
      [4.924,-4.336,14.299],
      [4.47,-4.193,14.941],
      [4.556,-3.869,14.965],
      [-4.294,1.496,16.257],
      [4.365,-1.242,16.292],
    ],
    faces: [
      [6,3,0],
      [4,7,2],
      [7,1,2],
      [3,6,5],
      [5,7,4],
      [7,5,6],
      [9,0,3],
      [0,9,8],
      [7,11,10],
      [10,1,7],
      [6,12,7],
      [11,7,12],
      [0,8,6],
      [12,6,8],
      [9,3,5],
      [13,14,9],
      [9,5,13],
      [13,5,4],
      [4,15,13],
      [13,16,14],
      [1,10,17],
      [17,2,1],
      [15,18,19],
      [17,4,2],
      [15,17,18],
      [4,17,15],
      [21,11,20],
      [12,20,11],
      [20,12,8],
      [16,9,14],
      [16,20,8],
      [9,16,8],
      [16,13,15],
      [21,20,16],
      [15,19,21],
      [21,16,15],
      [11,21,10],
      [17,10,19],
      [19,18,17],
      [19,10,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.921,4.347],[-6.523,-0.737]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.16,0.72],[5.24,7.71,0.58],[8.61,11.09,0.58],[11.99,14.46,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.1,
    sill: true,
    ledge: 4.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-75-amsterdam",
  name: "Houtmankade 75",
  description: "De gevel aan de waterzijde is circa 5,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00865/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
