// Groenburgwal 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177820",
  origin: [121636.53,486807.98],
  groundHeight: 43.81,
  groundSamplePoints: [[3.523,-2.037],[3.109,-2.731],[3.937,-1.343],[4.425,-2.575]],
  groundNapM: 0.82,
  parts: [
  {
    vertices: [
      [1.537,-2.747,-0.55],
      [-3.141,-0.261,-0.55],
      [-1.468,2.817,-0.55],
      [3.192,0.029,-0.55],
      [-2.228,1.42,-0.55],
      [2.377,-1.339,-0.55],
      [2.377,-1.339,8.713],
      [3.192,0.029,6.972],
      [-1.468,2.817,6.986],
      [-2.228,1.42,8.723],
      [-3.141,-0.261,6.513],
      [1.537,-2.747,6.818],
    ],
    faces: [
      [0,1,4],
      [4,2,3],
      [4,5,0],
      [5,4,3],
      [3,7,5],
      [6,5,7],
      [2,8,7],
      [7,3,2],
      [8,2,4],
      [4,9,8],
      [10,1,0],
      [0,11,10],
      [10,4,1],
      [4,10,9],
      [5,6,11],
      [11,0,5],
      [10,11,9],
      [6,9,11],
      [7,8,9],
      [9,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.536,-2.734],[3.191,0.042]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.04,0.72],[5.12,6.85,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 7.49,
    sill: true,
    ledge: 4.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenburgwal-46-amsterdam",
  name: "Groenburgwal 46",
  description: "De gevel aan de waterzijde is circa 3,23 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03586/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
