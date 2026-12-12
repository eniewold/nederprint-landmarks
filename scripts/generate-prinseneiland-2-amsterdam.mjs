// Prinseneiland 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176918",
  origin: [121012.9,488758.68],
  groundHeight: 44.684,
  groundSamplePoints: [[1.758,-4.325],[1.716,-5.374]],
  groundNapM: 1.694,
  parts: [
  {
    vertices: [
      [-3.91,3.061,-0.55],
      [4.457,2.734,-0.55],
      [3.899,-3.057,-0.55],
      [-4.446,-2.721,-0.55],
      [-4.173,0.243,-0.55],
      [4.198,0.055,-0.55],
      [-3.91,3.061,3.079],
      [-4.173,0.243,6.29],
      [-4.446,-2.721,4.082],
      [4.457,2.734,3.28],
      [4.198,0.055,6.333],
      [3.899,-3.057,4.014],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [11,3,2],
      [3,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.899,-3.06],[4.456,2.732]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.74,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.38,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-2-amsterdam",
  name: "Prinseneiland 2",
  description: "De gevel aan de waterzijde is circa 5,82 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00170/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
