// Brantasgracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012105841",
  origin: [123557.31,488017.92],
  groundHeight: 43.728,
  groundSamplePoints: [[-6.073,1.783],[-5.762,2.846],[-6.384,0.721],[-7.08,2.078]],
  groundNapM: 0.738,
  parts: [
  {
    vertices: [
      [4.164,-3.517,-0.55],
      [-5.395,-0.715,-0.55],
      [-4.151,3.535,-0.55],
      [5.409,0.733,-0.55],
      [0.678,2.12,-0.55],
      [-0.746,-2.077,-0.55],
      [0.678,2.12,15.095],
      [0.678,2.12,12.241],
      [-0.746,-2.077,12.277],
      [-0.746,-2.077,15.139],
      [4.164,-3.517,15.016],
      [-4.151,3.535,12.251],
      [-5.395,-0.715,12.287],
      [5.409,0.733,14.976],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [6,7,8],
      [8,9,6],
      [8,5,0],
      [8,10,9],
      [10,8,0],
      [11,2,1],
      [1,12,11],
      [8,1,5],
      [1,8,12],
      [3,13,0],
      [10,0,13],
      [7,6,13],
      [3,4,7],
      [7,13,3],
      [2,11,7],
      [7,4,2],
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
    line: [[-4.155,3.529],[-5.399,-0.721]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.89,0.65],[6.9,8.74,0.65],[9.75,11.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.22,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-13-amsterdam",
  name: "Brantasgracht 13",
  description: "De gevel aan de waterzijde is circa 4,43 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02570/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
