// Keizersgracht 456 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174680",
  origin: [120737.96,486693.18],
  groundHeight: 44.11,
  groundSamplePoints: [[6.549,3.727],[7.307,2.362],[5.791,5.092],[7.467,4.237]],
  groundNapM: 1.12,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 3 m².",
  parts: [
  {
    vertices: [
      [3.853,5.787,-0.55],
      [6.886,0.326,-0.55],
      [-2.733,-5.154,-0.55],
      [-4.24,-2.399,-0.55],
      [-5.065,-2.866,-0.55],
      [-6.656,-0.002,-0.55],
      [5.412,2.98,-0.55],
      [5.412,2.98,14.907],
      [3.853,5.787,9.988],
      [6.886,0.326,9.618],
      [-4.24,-2.399,14.922],
      [-4.24,-2.399,14.921],
      [-6.656,-0.002,9.912],
      [-5.065,-2.866,14.933],
      [-2.733,-5.154,9.449],
    ],
    faces: [
      [3,0,6],
      [3,1,2],
      [3,4,5],
      [1,3,6],
      [0,3,5],
      [0,8,6],
      [7,6,8],
      [6,7,9],
      [9,1,6],
      [10,11,7],
      [12,5,4],
      [4,13,12],
      [11,4,3],
      [11,10,13],
      [4,11,13],
      [5,12,0],
      [8,0,12],
      [14,2,1],
      [1,9,14],
      [14,3,2],
      [3,14,11],
      [10,7,8],
      [12,13,10],
      [10,8,12],
      [7,14,9],
      [14,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.885,0.342],[3.853,5.802]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.62,0.72],[4.7,6.8,0.58],[7.7,9.8,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.72,
    sill: true,
    ledge: 4.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-456-amsterdam",
  name: "Keizersgracht 456",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00825/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
