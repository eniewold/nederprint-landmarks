// Pand bij Groene Tunnel (220527) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220527",
  origin: [128481.28,485111.03],
  groundHeight: 46.644,
  groundSamplePoints: [[2.59,2.933],[2.345,3.149]],
  groundNapM: 3.654,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.187,1.485,-0.55],
      [-1.202,-2.352,-0.55],
      [-2.183,-1.487,-0.55],
      [1.208,2.35,-0.55],
      [-1.202,-2.352,2.629],
      [2.187,1.485,2.538],
      [1.208,2.35,2.573],
      [-2.183,-1.487,2.663],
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
    line: [[-0.944,-2.06],[1.929,1.193]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-groene-tunnel-220527-amsterdam",
  name: "Pand bij Groene Tunnel (220527)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000453/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
