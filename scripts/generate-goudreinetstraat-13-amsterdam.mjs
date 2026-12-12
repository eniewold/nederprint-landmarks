// Goudreinetstraat 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121397",
  origin: [121882.85,491501.54],
  groundHeight: 44.499,
  groundSamplePoints: [[4.819,-1.331],[5.158,-0.101],[4.48,-2.56],[5.831,-1.61]],
  groundNapM: 1.509,
  parts: [
  {
    vertices: [
      [-2.846,3.44,-0.55],
      [4.197,1.501,-0.55],
      [2.839,-3.416,-0.55],
      [-3.976,-1.526,-0.55],
      [-4.2,-1.477,-0.55],
      [4.197,1.501,7.072],
      [-2.846,3.44,7.042],
      [-4.2,-1.477,6.988],
      [-3.976,-1.526,6.989],
      [2.839,-3.416,7.017],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [0,6,1],
      [5,1,6],
      [7,0,4],
      [0,7,6],
      [7,4,3],
      [3,8,7],
      [8,3,2],
      [2,9,8],
      [1,5,9],
      [9,2,1],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.839,-3.43],[4.196,1.487]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.99,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-13-amsterdam",
  name: "Goudreinetstraat 13",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00134/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
