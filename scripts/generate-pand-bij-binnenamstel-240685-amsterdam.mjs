// Pand bij Binnenamstel (240685) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240685",
  origin: [122146.64,485944.35],
  groundHeight: 43.071,
  groundSamplePoints: [[-10.834,-3.33],[-11.148,-2.346],[-10.521,-4.313],[-11.835,-3.649]],
  groundNapM: 0.081,
  parts: [
  {
    vertices: [
      [10.172,0.959,-0.55],
      [-8.924,-4.884,-0.55],
      [-10.178,-0.95,-0.55],
      [8.917,4.894,-0.55],
      [-8.924,-4.884,3.039],
      [10.172,0.959,3.039],
      [8.917,4.894,3.075],
      [-10.178,-0.95,3.075],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,6,2],
      [3,2,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.175,-0.953],[-8.921,-4.887]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-binnenamstel-240685-amsterdam",
  name: "Pand bij Binnenamstel (240685)",
  description: "De gevel aan de waterzijde is circa 4,13 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03043/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
