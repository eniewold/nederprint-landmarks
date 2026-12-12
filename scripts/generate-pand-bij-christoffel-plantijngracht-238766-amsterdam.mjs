// Pand bij Christoffel Plantijngracht (238766) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238766",
  origin: [116138.31,485964.82],
  groundHeight: 41.63,
  groundSamplePoints: [[3.977,2.82],[6.06,-0.129],[1.894,5.769],[4.834,3.426]],
  groundNapM: -1.36,
  parts: [
  {
    vertices: [
      [-7.035,3.857,-0.55],
      [-1.293,7.939,-0.55],
      [7.039,-3.858,-0.55],
      [1.295,-7.937,-0.55],
      [-4.249,5.837,-0.55],
      [4.04,-5.987,-0.55],
      [-1.293,7.939,4.058],
      [-4.249,5.837,5.117],
      [7.039,-3.858,4.04],
      [-7.035,3.857,3.956],
      [1.295,-7.937,3.97],
      [4.04,-5.987,5.114],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [7,9,11],
      [10,11,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.04,-3.857],[-1.292,7.939]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.52,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.16,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.295,-7.936],[7.04,-3.857]],
    margin: 0.56,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.51,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-christoffel-plantijngracht-238766-amsterdam",
  name: "Pand bij Christoffel Plantijngracht (238766)",
  description: "De gevel aan de waterzijde is circa 14,44 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-42-11_01546/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
