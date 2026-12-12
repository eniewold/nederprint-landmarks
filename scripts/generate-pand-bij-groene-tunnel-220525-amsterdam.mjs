// Pand bij Groene Tunnel (220525) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220525",
  origin: [128472.28,485118.94],
  groundHeight: 46.696,
  groundSamplePoints: [[2.584,2.935],[2.83,2.719]],
  groundNapM: 3.706,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.185,1.485,-0.55],
      [-1.196,-2.36,-0.55],
      [-2.18,-1.495,-0.55],
      [1.202,2.35,-0.55],
      [-1.196,-2.36,2.582],
      [2.185,1.485,2.463],
      [1.202,2.35,2.495],
      [-2.18,-1.495,2.614],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.938,-2.067],[1.927,1.192]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-groene-tunnel-220525-amsterdam",
  name: "Pand bij Groene Tunnel (220525)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000454/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
