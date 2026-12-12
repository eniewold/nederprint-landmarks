// Pand bij Lijnbaansgracht (169921) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169921",
  origin: [120512.85,486469.64],
  groundHeight: 43.25,
  groundSamplePoints: [[3.264,1.687],[4.792,-1.354],[1.737,4.729],[4.203,2.158]],
  groundNapM: 0.26,
  parts: [
  {
    vertices: [
      [-5.076,4.9,-0.55],
      [-0.997,7.161,-0.55],
      [5.114,-5.006,-0.55],
      [0.949,-7.098,-0.55],
      [-0.997,7.161,2.955],
      [-5.076,4.9,3.031],
      [5.114,-5.006,2.911],
      [0.949,-7.098,2.988],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.113,-5.002],[-0.997,7.165]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.25,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-lijnbaansgracht-169921-amsterdam",
  name: "Pand bij Lijnbaansgracht (169921)",
  description: "De gevel aan de waterzijde is circa 13,61 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track07_Sphere_00009/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
