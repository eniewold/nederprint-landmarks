// Pand bij Groene Tunnel (220588) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220588",
  origin: [128495.95,485098.15],
  groundHeight: 46.619,
  groundSamplePoints: [[2.573,2.945],[2.327,3.16]],
  groundNapM: 3.629,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.175,1.495,-0.55],
      [-1.2,-2.354,-0.55],
      [-2.182,-1.494,-0.55],
      [1.193,2.356,-0.55],
      [-1.2,-2.354,2.654],
      [2.175,1.495,2.545],
      [1.193,2.356,2.583],
      [-2.182,-1.494,2.691],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.943,-2.061],[1.918,1.202]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.91,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-groene-tunnel-220588-amsterdam",
  name: "Pand bij Groene Tunnel (220588)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000451/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
