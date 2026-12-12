// Pand bij Groene Tunnel (220523) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220523",
  origin: [128463.27,485126.84],
  groundHeight: 46.668,
  groundSamplePoints: [[2.593,2.928],[2.837,2.711]],
  groundNapM: 3.678,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.192,-1.479,-0.55],
      [1.209,2.349,-0.55],
      [2.184,1.481,-0.55],
      [-1.215,-2.347,-0.55],
      [1.209,2.349,2.565],
      [-2.192,-1.479,2.67],
      [2.184,1.481,2.488],
      [-1.215,-2.347,2.594],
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
    line: [[0.95,2.057],[-1.933,-1.187]],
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
  slug: "pand-bij-groene-tunnel-220523-amsterdam",
  name: "Pand bij Groene Tunnel (220523)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000456/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
