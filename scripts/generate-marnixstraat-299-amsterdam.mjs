// Marnixstraat 299 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169801",
  origin: [120231.13,487489.99],
  groundHeight: 43.071,
  groundSamplePoints: [[7.739,-2.112],[7.383,-3.153],[8.095,-1.071],[8.732,-2.452]],
  groundNapM: 0.081,
  parts: [
  {
    vertices: [
      [-5.635,3.739,-0.55],
      [7.178,0.397,-0.55],
      [5.754,-3.766,-0.55],
      [-7.267,-0.389,-0.55],
      [-1.232,2.591,-0.55],
      [-2.908,-1.52,-0.55],
      [-1.232,2.591,17.463],
      [-1.232,2.591,17.15],
      [-2.908,-1.52,17.197],
      [-2.908,-1.52,17.488],
      [5.754,-3.766,16.67],
      [-5.635,3.739,16.608],
      [-7.267,-0.389,16.661],
      [7.178,0.397,16.669],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [6,7,8],
      [8,9,6],
      [10,5,2],
      [8,10,9],
      [5,10,8],
      [11,0,3],
      [3,12,11],
      [12,3,5],
      [5,8,12],
      [1,13,2],
      [10,2,13],
      [7,6,13],
      [1,4,13],
      [7,13,4],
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
    line: [[5.75,-3.757],[7.173,0.406]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.66,0.72],[4.74,6.89,0.58],[7.79,9.94,0.58],[10.84,12.99,0.58],[13.89,16.04,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.68,
    sill: true,
    ledge: 4.18,
  },
  {
    line: [[-5.639,3.749],[-7.272,-0.38]],
    margin: 0.36,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.65,0.58],[4.73,6.87,0.58],[7.77,9.92,0.58],[10.82,12.96,0.58],[13.86,16.0,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-299-amsterdam",
  name: "Marnixstraat 299",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01005/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
