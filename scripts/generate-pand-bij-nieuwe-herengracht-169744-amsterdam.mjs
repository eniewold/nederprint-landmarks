// Pand bij Nieuwe Herengracht (169744) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169744",
  origin: [122245.22,486587.86],
  groundHeight: 44.256,
  groundSamplePoints: [[0.291,2.993],[-2.211,3.243],[0.395,4.038],[-2.107,4.288]],
  groundNapM: 1.266,
  parts: [
  {
    vertices: [
      [4.832,-2.142,-0.55],
      [-5.148,-1.144,-0.55],
      [-4.846,2.165,-0.55],
      [5.162,1.165,-0.55],
      [-5.148,-1.144,3.038],
      [4.832,-2.142,3.019],
      [5.162,1.165,2.966],
      [-4.846,2.165,2.985],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.16,1.15],[-4.847,2.15]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.3,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-herengracht-169744-amsterdam",
  name: "Pand bij Nieuwe Herengracht (169744)",
  description: "De gevel aan de waterzijde is circa 10,06 m breed. Het model heeft 5 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02876/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
