// Pand bij Wittenburgervaart (180562) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180562",
  origin: [123219.94,486966.47],
  groundHeight: 43.997,
  groundSamplePoints: [[2.777,-1.843],[2.498,-2.264],[3.056,-1.422],[3.653,-2.423]],
  groundNapM: 1.007,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [1.095,-1.93,-0.55],
      [-1.934,0.076,-0.55],
      [0.955,0.585,-0.55],
      [2.209,-0.246,-0.55],
      [0.006,-1.209,-0.55],
      [1.215,0.413,-0.55],
      [0.955,0.585,2.35],
      [-1.934,0.076,1.08],
      [0.006,-1.209,2.521],
      [1.095,-1.93,1.312],
      [1.215,0.413,2.528],
      [2.209,-0.246,1.335],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [1,7,2],
      [6,2,7],
      [9,4,0],
      [4,9,8],
      [2,6,5],
      [10,5,6],
      [3,11,9],
      [9,0,3],
      [5,10,11],
      [11,3,5],
      [7,1,4],
      [4,8,7],
      [8,9,10],
      [11,10,9],
      [10,6,8],
      [7,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.094,-1.94],[2.209,-0.256]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-wittenburgervaart-180562-amsterdam",
  name: "Pand bij Wittenburgervaart (180562)",
  description: "De gevel aan de waterzijde is circa 2,02 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01547/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
