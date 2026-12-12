// Scheepsbouwweg 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254510",
  origin: [121860.57,491135.47],
  groundHeight: 43.172,
  groundSamplePoints: [[-5.047,3.2],[-6.058,3.482]],
  groundNapM: 0.182,
  parts: [
  {
    vertices: [
      [3.3,-4.469,-0.55],
      [-5.144,-2.146,-0.55],
      [-3.28,4.517,-0.55],
      [5.134,2.181,-0.55],
      [3.3,-4.469,10.571],
      [5.134,2.181,10.53],
      [-3.28,4.517,1.76],
      [-5.144,-2.146,3.778],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.134,2.166],[-3.281,4.502]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.31,
    sill: false,
    ledge: null,
    top: {"center":4.37,"width":7.65,"peak":10.02,"eave":3.16,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.144,-2.162],[3.299,-4.485]],
    margin: 0.7,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.2,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-60-amsterdam",
  name: "Scheepsbouwweg 60",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met tuitgevel. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01420/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
