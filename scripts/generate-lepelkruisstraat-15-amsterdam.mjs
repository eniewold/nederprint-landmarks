// Lepelkruisstraat 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180462",
  origin: [122415.44,486224.08],
  groundHeight: 43.805,
  groundSamplePoints: [[1.171,-3.902],[3.846,-3.092],[-1.504,-4.712],[1.476,-4.907]],
  groundNapM: 0.815,
  parts: [
  {
    vertices: [
      [-5.496,0.411,-0.55],
      [-5.617,1.152,-0.55],
      [4.555,4.221,-0.55],
      [6.127,-0.987,-0.55],
      [-4.574,-4.227,-0.55],
      [-5.924,0.29,-0.55],
      [-4.574,-4.227,16.257],
      [6.127,-0.987,16.392],
      [-5.617,1.152,16.319],
      [-5.496,0.411,16.311],
      [4.555,4.221,16.448],
      [-5.924,0.29,16.305],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [9,1,0],
      [1,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,7],
      [7,3,2],
      [6,5,4],
      [5,6,11],
      [5,11,0],
      [9,0,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.57,-4.23],[6.13,-0.99]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.55,0.72],[4.63,6.7,0.58],[7.6,9.67,0.58],[10.57,12.64,0.58],[13.54,15.61,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.25,
    sill: false,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "lepelkruisstraat-15-amsterdam",
  name: "Lepelkruisstraat 15",
  description: "De gevel aan de waterzijde is circa 11,18 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02341/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
