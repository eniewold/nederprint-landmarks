// Pand bij Hoekenesgracht (229965) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012229965",
  origin: [114832.02,485839.4],
  groundHeight: 42.566,
  groundSamplePoints: [[2.995,1.765],[-2.231,-0.72]],
  groundNapM: -0.424,
  parts: [
  {
    vertices: [
      [-1.409,1.107,-0.55],
      [0.481,1.722,-0.55],
      [1.406,-1.124,-0.55],
      [-0.484,-1.74,-0.55],
      [1.406,-1.124,2.739],
      [0.481,1.722,2.539],
      [-0.484,-1.74,2.965],
      [-1.409,1.107,2.765],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.406,-1.112],[0.481,1.735]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-229965-amsterdam",
  name: "Pand bij Hoekenesgracht (229965)",
  description: "De gevel aan de waterzijde is circa 2,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_01136/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
