// Nico Jessekade 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160117",
  origin: [128599.43,484879.67],
  groundHeight: 44.788,
  groundSamplePoints: [[-3.162,2.782],[-4.48,1.278],[-1.845,4.285],[-3.952,3.474]],
  groundNapM: 1.798,
  parts: [
  {
    vertices: [
      [-0.483,-4.886,-0.55],
      [-4.782,-1.114,-0.55],
      [0.489,4.9,-0.55],
      [4.791,1.12,-0.55],
      [3.058,-0.853,-0.55],
      [-1.415,2.728,-0.55],
      [3.058,-0.853,6.214],
      [4.791,1.12,6.344],
      [3.058,-0.853,9.119],
      [0.671,0.555,6.226],
      [0.671,0.555,9.117],
      [-1.415,2.728,9.133],
      [-1.415,2.728,6.281],
      [-4.782,-1.114,9.014],
      [0.489,4.9,6.424],
      [-0.483,-4.886,8.994],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [3,7,6],
      [6,4,3],
      [9,10,8],
      [8,6,9],
      [12,5,1],
      [12,13,11],
      [13,12,1],
      [12,2,5],
      [2,12,14],
      [2,14,7],
      [7,3,2],
      [15,1,0],
      [1,15,13],
      [6,8,15],
      [0,4,6],
      [6,15,0],
      [12,11,10],
      [10,9,12],
      [7,14,9],
      [9,6,7],
      [12,9,14],
      [15,8,10],
      [11,13,10],
      [15,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.488,4.899],[-4.782,-1.115]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.34,
    sill: false,
    ledge: 3.42,
  },
  {
    line: [[4.79,1.119],[0.488,4.899]],
    margin: 0.46,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.88,0.65],[4.07,5.67,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nico-jessekade-1-amsterdam",
  name: "Nico Jessekade 1",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02040/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
