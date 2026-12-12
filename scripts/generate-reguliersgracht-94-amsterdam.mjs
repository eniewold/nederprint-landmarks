// Reguliersgracht 94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171719",
  origin: [121527.8,486047.79],
  groundHeight: 44.073,
  groundSamplePoints: [[5.111,0.14],[5.086,1.687],[5.136,-1.408],[6.161,0.157]],
  groundNapM: 1.083,
  parts: [
  {
    vertices: [
      [-3.418,2.984,-0.55],
      [3.711,3.226,-0.55],
      [3.793,-2.889,-0.55],
      [3.811,-2.963,-0.55],
      [-4.193,-2.946,-0.55],
      [0.331,-2.956,-0.55],
      [0.243,3.108,-0.55],
      [3.711,3.226,10.944],
      [0.243,3.108,15.187],
      [3.793,-2.889,11.105],
      [-3.418,2.984,10.537],
      [-4.193,-2.946,9.591],
      [3.811,-2.963,11.087],
      [0.331,-2.956,15.339],
    ],
    faces: [
      [5,4,0],
      [6,1,2],
      [2,3,5],
      [5,0,6],
      [6,2,5],
      [6,8,7],
      [7,1,6],
      [1,7,2],
      [9,2,7],
      [11,0,4],
      [0,11,10],
      [0,10,6],
      [8,6,10],
      [2,9,12],
      [12,3,2],
      [11,4,5],
      [5,13,11],
      [12,5,3],
      [5,12,13],
      [10,13,8],
      [13,10,11],
      [7,8,9],
      [13,12,9],
      [13,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.811,-2.977],[3.711,3.213]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.22,0.72],[5.3,7.67,0.58],[8.57,10.94,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.58,
    sill: true,
    ledge: 4.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-94-amsterdam",
  name: "Reguliersgracht 94",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00754/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
