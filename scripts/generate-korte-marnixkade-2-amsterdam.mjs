// Korte Marnixkade 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173747",
  origin: [120633.49,488640.96],
  groundHeight: 44.517,
  groundSamplePoints: [[-6.815,2.916],[-7.355,1.563],[-6.276,4.27],[-7.79,3.305]],
  groundNapM: 1.527,
  parts: [
  {
    vertices: [
      [-6.64,-0.287,-0.55],
      [-4.482,5.126,-0.55],
      [1.436,2.836,-0.55],
      [1.211,2.282,-0.55],
      [6.317,0.177,-0.55],
      [4.995,-3.018,-0.55],
      [6.66,-3.718,-0.55],
      [6.054,-5.283,-0.55],
      [5.327,-3.158,-0.55],
      [4.686,-4.744,-0.55],
      [1.211,2.282,18.345],
      [1.436,2.836,18.328],
      [6.317,0.177,17.921],
      [-4.482,5.126,18.82],
      [-6.64,-0.287,18.983],
      [6.66,-3.718,16.133],
      [5.327,-3.158,16.157],
      [4.686,-4.744,16.264],
      [4.686,-4.744,18.042],
      [6.054,-5.283,16.238],
      [4.995,-3.018,18.021],
      [5.327,-3.158,17.993],
    ],
    faces: [
      [9,6,7],
      [3,0,1],
      [1,2,3],
      [3,4,5],
      [6,9,8],
      [0,3,9],
      [9,3,5],
      [8,9,5],
      [2,11,3],
      [10,3,11],
      [3,10,12],
      [12,4,3],
      [13,1,0],
      [0,14,13],
      [1,13,11],
      [11,2,1],
      [8,16,15],
      [15,6,8],
      [17,0,9],
      [17,18,14],
      [0,17,14],
      [19,9,7],
      [9,19,17],
      [6,15,7],
      [19,7,15],
      [4,12,5],
      [20,5,12],
      [5,20,16],
      [16,8,5],
      [21,16,20],
      [16,21,17],
      [18,17,21],
      [13,14,10],
      [10,11,13],
      [20,12,10],
      [18,21,20],
      [18,10,14],
      [18,20,10],
      [19,15,17],
      [16,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.482,5.123],[-6.64,-0.29]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.16,0.65],[7.17,9.16,0.65],[10.17,12.16,0.65],[13.17,15.15,0.65],[16.16,18.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.79,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixkade-2-amsterdam",
  name: "Korte Marnixkade 2",
  description: "De gevel aan de waterzijde is circa 5,83 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02042/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
