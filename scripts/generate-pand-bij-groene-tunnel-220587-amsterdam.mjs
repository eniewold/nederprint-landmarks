// Pand bij Groene Tunnel (220587) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220587",
  origin: [128494.96,485099.01],
  groundHeight: 46.598,
  groundSamplePoints: [[2.58,2.946],[2.826,2.731]],
  groundNapM: 3.608,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.2,2.356,-0.55],
      [2.183,1.496,-0.55],
      [-1.192,-2.354,-0.55],
      [-2.175,-1.493,-0.55],
      [2.183,1.496,2.578],
      [1.2,2.356,2.584],
      [-1.192,-2.354,2.709],
      [-2.175,-1.493,2.715],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[0.943,2.063],[-1.918,-1.2]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-groene-tunnel-220587-amsterdam",
  name: "Pand bij Groene Tunnel (220587)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000452/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
