// Marnixstraat 109 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169695",
  origin: [120546.37,488277.85],
  groundHeight: 43.017,
  groundSamplePoints: [[7.342,-2.888],[6.787,-4.294],[7.897,-1.482],[8.318,-3.274]],
  groundNapM: 0.027,
  parts: [
  {
    vertices: [
      [4.975,-5.204,-0.55],
      [-7.19,-0.436,-0.55],
      [-4.971,5.231,-0.55],
      [7.196,0.421,-0.55],
      [5.822,0.964,-0.55],
      [3.59,-4.66,-0.55],
      [3.59,-4.66,16.735],
      [4.975,-5.204,14.67],
      [-4.971,5.231,16.652],
      [-7.19,-0.436,16.68],
      [7.196,0.421,14.659],
      [5.822,0.964,16.708],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,5,0],
      [5,7,6],
      [8,2,1],
      [1,9,8],
      [9,1,5],
      [5,6,9],
      [3,10,0],
      [7,0,10],
      [4,11,10],
      [10,3,4],
      [2,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.976,-5.205],[7.196,0.42]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.33,0.72],[4.41,6.31,0.58],[7.21,9.11,0.58],[10.01,11.91,0.58],[12.81,14.72,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.36,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-109-amsterdam",
  name: "Marnixstraat 109",
  description: "De gevel aan de waterzijde is circa 6,05 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02621/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
