// Pand bij Hoekenesgracht (229966) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012229966",
  origin: [114826.33,485837.57],
  groundHeight: 42.46,
  groundSamplePoints: [[2.228,0.727],[1.997,1.438],[2.46,0.015],[3.227,1.051]],
  groundNapM: -0.53,
  parts: [
  {
    vertices: [
      [1.407,-1.127,-0.55],
      [-0.482,-1.742,-0.55],
      [-1.408,1.106,-0.55],
      [0.483,1.72,-0.55],
      [1.407,-1.127,2.638],
      [0.483,1.72,2.616],
      [-1.408,1.106,2.642],
      [-0.482,-1.742,2.665],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.407,-1.114],[0.482,1.733]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-229966-amsterdam",
  name: "Pand bij Hoekenesgracht (229966)",
  description: "De gevel aan de waterzijde is circa 2,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_01136/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
