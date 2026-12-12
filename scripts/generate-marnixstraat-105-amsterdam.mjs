// Marnixstraat 105 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168633",
  origin: [120550.79,488289.05],
  groundHeight: 42.983,
  groundSamplePoints: [[7.333,-2.908],[6.782,-4.303],[7.883,-1.513],[8.31,-3.293]],
  groundNapM: -0.007,
  parts: [
  {
    vertices: [
      [4.976,-5.203,-0.55],
      [-7.183,-0.375,-0.55],
      [-4.979,5.205,-0.55],
      [7.177,0.379,-0.55],
      [5.814,0.921,-0.55],
      [3.605,-4.658,-0.55],
      [5.814,0.921,16.775],
      [-4.979,5.205,16.723],
      [7.177,0.379,14.662],
      [-7.183,-0.375,16.715],
      [3.605,-4.658,16.767],
      [4.976,-5.203,14.642],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,11],
      [11,0,3],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.976,-5.203],[7.178,0.378]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.33,0.72],[4.41,6.31,0.58],[7.21,9.12,0.58],[10.02,11.92,0.58],[12.82,14.73,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.37,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-105-amsterdam",
  name: "Marnixstraat 105",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
