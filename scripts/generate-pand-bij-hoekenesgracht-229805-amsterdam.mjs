// Pand bij Hoekenesgracht (229805) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012229805",
  origin: [114821.28,485892.65],
  groundHeight: 42.449,
  groundSamplePoints: [[2.229,0.702],[2.006,1.416],[2.452,-0.012],[3.231,1.015]],
  groundNapM: -0.541,
  parts: [
  {
    vertices: [
      [-1.391,1.143,-0.55],
      [0.495,1.732,-0.55],
      [1.387,-1.122,-0.55],
      [-0.499,-1.711,-0.55],
      [1.387,-1.122,2.655],
      [0.495,1.732,2.645],
      [-0.499,-1.711,2.679],
      [-1.391,1.143,2.67],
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
    line: [[1.386,-1.128],[0.494,1.727]],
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
  slug: "pand-bij-hoekenesgracht-229805-amsterdam",
  name: "Pand bij Hoekenesgracht (229805)",
  description: "De gevel aan de waterzijde is circa 2,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_01125/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
