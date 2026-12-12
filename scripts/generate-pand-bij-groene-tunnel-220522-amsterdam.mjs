// Pand bij Groene Tunnel (220522) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220522",
  origin: [128462.29,485127.71],
  groundHeight: 46.673,
  groundSamplePoints: [[2.597,2.925],[2.841,2.708]],
  groundNapM: 3.683,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.212,-2.349,-0.55],
      [-2.187,-1.483,-0.55],
      [1.212,2.345,-0.55],
      [2.189,1.479,-0.55],
      [-2.187,-1.483,2.669],
      [-1.212,-2.349,2.64],
      [2.189,1.479,2.53],
      [1.212,2.345,2.559],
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
    line: [[0.953,2.053],[-1.928,-1.191]],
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
  slug: "pand-bij-groene-tunnel-220522-amsterdam",
  name: "Pand bij Groene Tunnel (220522)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000456/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
