// Houtmankade 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172637",
  origin: [120793.05,488980.93],
  groundHeight: 44.155,
  groundSamplePoints: [[-7.015,2.21],[-7.412,0.952],[-6.618,3.469],[-8.016,2.526]],
  groundNapM: 1.165,
  parts: [
  {
    vertices: [
      [-4.933,4.326,-0.55],
      [6.514,0.723,-0.55],
      [4.925,-4.315,-0.55],
      [-6.521,-0.71,-0.55],
      [-4.677,4.245,-0.55],
      [6.149,0.838,-0.55],
      [4.382,-4.144,-0.55],
      [-6.424,-0.402,-0.55],
      [6.514,0.723,14.477],
      [6.149,0.838,14.951],
      [-6.424,-0.402,14.725],
      [-6.424,-0.402,14.946],
      [-6.224,-0.468,14.946],
      [4.925,-4.315,14.417],
      [-6.521,-0.71,14.774],
      [4.382,-4.144,14.822],
      [4.382,-4.144,15.125],
      [-4.677,4.245,14.893],
      [-4.933,4.326,14.612],
      [4.531,-3.333,15.26],
      [4.336,-1.226,16.299],
      [-4.242,1.467,16.256],
    ],
    faces: [
      [2,5,1],
      [5,2,6],
      [6,3,7],
      [7,0,4],
      [5,6,4],
      [6,7,4],
      [5,9,8],
      [8,1,5],
      [11,12,10],
      [1,8,13],
      [13,2,1],
      [10,7,3],
      [10,14,11],
      [14,10,3],
      [14,3,6],
      [6,15,14],
      [13,6,2],
      [15,13,16],
      [6,13,15],
      [0,18,4],
      [17,4,18],
      [15,16,19],
      [18,0,7],
      [7,10,18],
      [4,17,5],
      [9,5,17],
      [14,15,12],
      [12,11,14],
      [20,21,15],
      [19,20,15],
      [12,15,21],
      [8,9,20],
      [16,13,19],
      [8,20,19],
      [8,19,13],
      [21,17,18],
      [10,12,21],
      [21,18,10],
      [21,20,9],
      [9,17,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.934,4.322],[-6.521,-0.713]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.17,0.72],[5.25,7.73,0.58],[8.63,11.11,0.58],[12.01,14.5,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.14,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-73-amsterdam",
  name: "Houtmankade 73",
  description: "De gevel aan de waterzijde is circa 5,28 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00864/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
