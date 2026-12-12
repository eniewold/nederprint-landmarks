// Pand bij Hoekenesgracht (229806) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012229806",
  origin: [114815.56,485890.85],
  groundHeight: 42.398,
  groundSamplePoints: [[2.234,0.698],[2.011,1.412],[2.457,-0.016],[3.236,1.011]],
  groundNapM: -0.592,
  parts: [
  {
    vertices: [
      [1.392,-1.126,-0.55],
      [-0.494,-1.714,-0.55],
      [-1.386,1.14,-0.55],
      [0.5,1.73,-0.55],
      [1.392,-1.126,2.725],
      [0.5,1.73,2.717],
      [-1.386,1.14,2.692],
      [-0.494,-1.714,2.7],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.391,-1.132],[0.499,1.723]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.04,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-229806-amsterdam",
  name: "Pand bij Hoekenesgracht (229806)",
  description: "De gevel aan de waterzijde is circa 2,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_01125/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
