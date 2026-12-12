// Bilderdijkkade 105 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012154116",
  origin: [119912.81,486554.17],
  groundHeight: 44.124,
  groundSamplePoints: [[-4.423,-1.828],[-3.836,-3.238],[-5.01,-0.418],[-5.392,-2.232]],
  groundNapM: 1.134,
  parts: [
  {
    vertices: [
      [-2.001,-4.117,-0.55],
      [-4.35,1.523,-0.55],
      [1.565,3.993,-0.55],
      [2.05,2.871,-0.55],
      [2.529,3.092,-0.55],
      [4.451,-1.302,-0.55],
      [0.973,-2.819,-0.55],
      [-1.295,2.8,-0.55],
      [2.05,2.871,13.276],
      [1.565,3.993,13.306],
      [2.529,3.092,12.826],
      [0.973,-2.819,15.926],
      [4.451,-1.302,12.689],
      [-1.295,2.8,15.95],
      [-4.35,1.523,13.054],
      [-2.001,-4.117,13.089],
    ],
    faces: [
      [1,6,0],
      [6,1,7],
      [7,2,3],
      [3,4,5],
      [3,6,7],
      [6,3,5],
      [2,9,8],
      [8,3,2],
      [3,8,10],
      [10,4,3],
      [12,6,5],
      [6,12,11],
      [7,13,9],
      [9,2,7],
      [14,1,0],
      [0,15,14],
      [4,10,12],
      [12,5,4],
      [1,14,7],
      [13,7,14],
      [15,0,6],
      [6,11,15],
      [13,11,8],
      [8,9,13],
      [12,10,8],
      [12,8,11],
      [13,14,11],
      [15,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.351,1.511],[-2.002,-4.129]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,3.96,0.72],[4.56,6.66,0.58],[8.03,10.13,0.58],[11.03,13.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.48,
    sill: true,
    ledge: 4.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-105-amsterdam",
  name: "Bilderdijkkade 105",
  description: "De gevel aan de waterzijde is circa 6,11 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01676/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
