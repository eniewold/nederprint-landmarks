// Plantage Muidergracht 109 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170831",
  origin: [122868.36,486349.13],
  groundHeight: 43.552,
  groundSamplePoints: [[-3.519,-6.14],[-4.376,-5.637],[-2.661,-6.642],[-4.049,-7.046]],
  groundNapM: 0.562,
  parts: [
  {
    vertices: [
      [-1.124,-5.981,-0.55],
      [-4.553,-3.971,-0.55],
      [1.104,5.964,-0.55],
      [4.548,3.98,-0.55],
      [3.514,2.164,-0.55],
      [0.35,4.64,-0.55],
      [3.514,2.164,7.803],
      [3.514,2.164,2.629],
      [0.35,4.64,2.49],
      [0.35,4.64,7.819],
      [4.548,3.98,2.641],
      [1.104,5.964,2.499],
      [-4.553,-3.971,7.832],
      [-1.124,-5.981,7.815],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [8,9,7],
      [6,7,9],
      [3,10,7],
      [7,4,3],
      [8,2,5],
      [2,8,11],
      [2,11,3],
      [10,3,11],
      [8,5,1],
      [8,12,9],
      [12,8,1],
      [13,1,0],
      [1,13,12],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,10],
      [10,11,8],
      [9,12,6],
      [13,6,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.551,-3.97],[-1.121,-5.98]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.18,0.72],[5.26,7.14,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 7.78,
    sill: true,
    ledge: 4.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-109-amsterdam",
  name: "Plantage Muidergracht 109",
  description: "De gevel aan de waterzijde is circa 3,98 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01669/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
