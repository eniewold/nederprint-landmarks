// Pand bij Groene Tunnel (220520) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220520",
  origin: [128453.26,485135.65],
  groundHeight: 46.632,
  groundSamplePoints: [[2.578,2.937],[2.824,2.722]],
  groundNapM: 3.642,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.195,-2.362,-0.55],
      [-2.177,-1.502,-0.55],
      [1.198,2.348,-0.55],
      [2.18,1.489,-0.55],
      [-2.177,-1.502,2.7],
      [-1.195,-2.362,2.655],
      [2.18,1.489,2.531],
      [1.198,2.348,2.575],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.941,2.055],[-1.92,-1.209]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-groene-tunnel-220520-amsterdam",
  name: "Pand bij Groene Tunnel (220520)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000457/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
