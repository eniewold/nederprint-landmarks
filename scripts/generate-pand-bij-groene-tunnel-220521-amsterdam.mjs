// Pand bij Groene Tunnel (220521) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220521",
  origin: [128454.24,485134.79],
  groundHeight: 46.617,
  groundSamplePoints: [[2.58,2.936],[2.335,3.151]],
  groundNapM: 3.627,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.175,-1.502,-0.55],
      [1.2,2.349,-0.55],
      [2.18,1.487,-0.55],
      [-1.195,-2.362,-0.55],
      [1.2,2.349,2.601],
      [-2.175,-1.502,2.673],
      [2.18,1.487,2.542],
      [-1.195,-2.362,2.614],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.943,2.056],[-1.918,-1.209]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-groene-tunnel-220521-amsterdam",
  name: "Pand bij Groene Tunnel (220521)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000457/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
