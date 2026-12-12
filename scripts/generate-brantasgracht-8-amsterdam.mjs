// Brantasgracht 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135388",
  origin: [123530.46,488025.69],
  groundHeight: 43.725,
  groundSamplePoints: [[6.086,-1.789],[6.405,-0.708],[5.768,-2.87],[7.094,-2.086]],
  groundNapM: 0.735,
  parts: [
  {
    vertices: [
      [-4.157,3.575,-0.55],
      [5.431,0.761,-0.55],
      [4.158,-3.564,-0.55],
      [-5.426,-0.75,-0.55],
      [-1.921,2.919,-0.55],
      [-3.193,-1.406,-0.55],
      [-1.921,2.919,15.058],
      [-1.921,2.919,12.239],
      [-3.193,-1.406,12.526],
      [-3.193,-1.406,15.184],
      [4.158,-3.564,15.086],
      [-4.157,3.575,12.038],
      [-5.426,-0.75,12.324],
      [5.431,0.761,14.96],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [6,7,8],
      [8,9,6],
      [8,5,2],
      [8,10,9],
      [10,8,2],
      [11,0,3],
      [3,12,11],
      [12,3,5],
      [5,8,12],
      [1,13,2],
      [10,2,13],
      [7,6,13],
      [1,4,7],
      [7,13,1],
      [0,11,4],
      [7,4,11],
      [9,10,6],
      [13,6,10],
      [12,8,11],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.155,-3.57],[5.428,0.754]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.83,0.65],[6.84,8.66,0.65],[9.67,11.49,0.65],[12.5,14.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.95,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-8-amsterdam",
  name: "Brantasgracht 8",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02570/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
