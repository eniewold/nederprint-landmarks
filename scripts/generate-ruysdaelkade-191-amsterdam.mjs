// Ruysdaelkade 191 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166643",
  origin: [120917.5,485007.82],
  groundHeight: 43.956,
  groundSamplePoints: [[-7.708,-1.225],[-7.75,-2.495],[-7.666,0.045],[-8.757,-1.19]],
  groundNapM: 0.966,
  parts: [
  {
    vertices: [
      [-6.275,1.256,-0.55],
      [5.884,3.709,-0.55],
      [6.917,-1.022,-0.55],
      [-6.444,-3.825,-0.55],
      [5.23,3.577,-0.55],
      [6.311,-1.149,-0.55],
      [5.884,3.709,10.325],
      [5.23,3.577,10.476],
      [6.311,-1.149,15.726],
      [6.311,-1.149,10.438],
      [5.23,3.577,15.748],
      [-6.275,1.256,16.07],
      [-6.444,-3.825,16.083],
      [6.917,-1.022,10.298],
    ],
    faces: [
      [5,1,2],
      [0,5,3],
      [5,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [7,10,8],
      [8,9,7],
      [11,0,3],
      [3,12,11],
      [9,3,5],
      [9,8,12],
      [3,9,12],
      [1,6,13],
      [13,2,1],
      [13,5,2],
      [5,13,9],
      [0,11,7],
      [7,4,0],
      [10,7,11],
      [6,7,9],
      [9,13,6],
      [12,8,11],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.274,1.27],[-6.443,-3.81]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.5,0.72],[4.58,6.6,0.58],[7.5,9.53,0.58],[10.43,12.46,0.58],[13.36,15.39,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.03,
    sill: true,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-191-amsterdam",
  name: "Ruysdaelkade 191",
  description: "De gevel aan de waterzijde is circa 5,08 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_12-19-22_01482/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
