// Houtmankade 61 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173100",
  origin: [120803.95,489014.82],
  groundHeight: 44.089,
  groundSamplePoints: [[-7.026,2.233],[-6.596,3.584],[-7.457,0.883],[-8.027,2.552]],
  groundNapM: 1.099,
  parts: [
  {
    vertices: [
      [-4.878,4.527,-0.55],
      [6.599,0.872,-0.55],
      [4.877,-4.53,-0.55],
      [-6.6,-0.875,-0.55],
      [2.579,2.153,-0.55],
      [5.509,1.22,-0.55],
      [3.723,-4.162,-0.55],
      [0.423,-3.111,-0.55],
      [5.509,1.22,15.948],
      [2.579,2.153,16.324],
      [6.599,0.872,14.036],
      [-4.878,4.527,15.746],
      [-6.6,-0.875,15.702],
      [0.423,-3.111,16.363],
      [0.423,-3.111,16.654],
      [4.877,-4.53,13.918],
      [3.723,-4.162,15.94],
      [2.579,2.153,16.757],
    ],
    faces: [
      [7,0,4],
      [2,5,1],
      [5,2,6],
      [0,7,3],
      [5,6,4],
      [6,7,4],
      [4,9,8],
      [8,5,4],
      [5,8,10],
      [10,1,5],
      [12,0,3],
      [0,12,11],
      [12,3,7],
      [13,14,12],
      [12,7,13],
      [1,10,15],
      [15,2,1],
      [15,6,2],
      [6,15,16],
      [9,17,14],
      [14,13,9],
      [16,7,6],
      [7,16,13],
      [0,11,4],
      [9,4,11],
      [17,9,11],
      [15,10,16],
      [8,16,10],
      [9,13,16],
      [16,8,9],
      [12,14,11],
      [17,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.879,4.524],[-6.601,-0.878]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.42,0.72],[4.5,6.48,0.58],[7.38,9.35,0.58],[10.25,12.22,0.58],[13.12,15.1,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.74,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-61-amsterdam",
  name: "Houtmankade 61",
  description: "De gevel aan de waterzijde is circa 5,67 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00857/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
