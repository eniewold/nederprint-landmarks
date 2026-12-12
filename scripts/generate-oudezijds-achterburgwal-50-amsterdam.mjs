// Oudezijds Achterburgwal 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177994",
  origin: [121776.68,487458.27],
  groundHeight: 43.537,
  groundSamplePoints: [[5.437,-2.918],[4.664,-4.042],[6.209,-1.795],[6.302,-3.513]],
  groundNapM: 0.547,
  parts: [
  {
    vertices: [
      [2.779,-4.396,-0.55],
      [2.702,-4.342,-0.55],
      [-5.589,-0.544,-0.55],
      [-2.955,4.609,-0.55],
      [5.869,0.098,-0.55],
      [5.849,0.033,-0.55],
      [4.562,-1.825,-0.55],
      [-4.035,2.496,-0.55],
      [2.702,-4.342,10.273],
      [2.779,-4.396,10.251],
      [4.562,-1.825,14.537],
      [5.869,0.098,9.978],
      [-2.955,4.609,10.165],
      [-4.035,2.496,14.851],
      [-5.589,-0.544,10.114],
      [5.849,0.033,10.11],
    ],
    faces: [
      [4,5,6],
      [6,0,1],
      [1,2,7],
      [6,3,4],
      [7,6,1],
      [3,6,7],
      [9,1,0],
      [1,9,8],
      [6,10,9],
      [9,0,6],
      [3,12,11],
      [11,4,3],
      [12,3,7],
      [7,13,12],
      [14,2,1],
      [1,8,14],
      [5,15,6],
      [10,6,15],
      [4,11,5],
      [15,5,11],
      [14,7,2],
      [7,14,13],
      [13,10,12],
      [11,12,15],
      [15,12,10],
      [13,14,8],
      [8,9,10],
      [10,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.779,-4.401],[5.869,0.094]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.03,0.72],[5.11,7.3,0.58],[8.2,10.39,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.03,
    sill: true,
    ledge: 4.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-50-amsterdam",
  name: "Oudezijds Achterburgwal 50",
  description: "De gevel aan de waterzijde is circa 5,45 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01564/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
