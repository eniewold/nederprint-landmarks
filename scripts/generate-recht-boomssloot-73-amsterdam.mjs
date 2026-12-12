// Recht Boomssloot 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182151",
  origin: [122075.79,487263.13],
  groundHeight: 44.074,
  groundSamplePoints: [[-5.204,-5.67],[-6.137,-4.785],[-4.272,-6.555],[-5.927,-6.432]],
  groundNapM: 1.084,
  parts: [
  {
    vertices: [
      [-2.411,-6.46,-0.55],
      [-6.141,-2.921,-0.55],
      [2.484,6.431,-0.55],
      [6.148,3.071,-0.55],
      [2.587,-0.894,-0.55],
      [-0.623,3.061,-0.55],
      [2.587,-0.894,16.571],
      [2.587,-0.894,13.625],
      [-0.623,3.061,13.569],
      [-0.623,3.061,16.562],
      [6.148,3.071,13.574],
      [-6.141,-2.921,17.274],
      [2.484,6.431,13.525],
      [-2.411,-6.46,17.223],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [8,9,7],
      [6,7,9],
      [3,10,4],
      [7,4,10],
      [8,5,1],
      [8,11,9],
      [11,8,1],
      [12,2,5],
      [5,8,12],
      [2,12,3],
      [10,3,12],
      [13,1,0],
      [1,13,11],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,10],
      [10,12,8],
      [9,11,6],
      [13,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.14,-2.921],[-2.41,-6.46]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.96,0.72],[5.48,8.47,0.58],[9.37,12.36,0.58],[13.26,16.25,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.17,
    sill: true,
    ledge: 5.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-73-amsterdam",
  name: "Recht Boomssloot 73",
  description: "De gevel aan de waterzijde is circa 5,14 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00555/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
