// Prinseneiland 14 · pand 167858 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167858",
  origin: [120949.81,488865.51],
  groundHeight: 44.187,
  groundSamplePoints: [[8.61,4.541],[9.658,4.601]],
  groundNapM: 1.197,
  parts: [
  {
    vertices: [
      [7.84,-7.509,-0.55],
      [7.856,-7.777,-0.55],
      [-6.868,-9.062,-0.55],
      [-7.801,8.322,-0.55],
      [7.031,8.547,-0.55],
      [7.938,-7.5,-0.55],
      [7.938,-7.5,3.396],
      [7.031,8.547,3.038],
      [-7.801,8.322,3.006],
      [-6.868,-9.062,3.394],
      [7.856,-7.777,3.401],
      [7.84,-7.509,3.396],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [4,7,5],
      [6,5,7],
      [8,3,2],
      [2,9,8],
      [9,2,1],
      [1,10,9],
      [3,8,4],
      [7,4,8],
      [11,0,5],
      [5,6,11],
      [0,11,1],
      [10,1,11],
      [8,9,11],
      [6,7,11],
      [10,11,9],
      [8,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.031,8.544],[-7.801,8.319]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.34,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-14-12167858-amsterdam",
  name: "Prinseneiland 14 · pand 167858",
  description: "De gevel aan de waterzijde is circa 14,83 m breed. Het model heeft 5 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000258/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
