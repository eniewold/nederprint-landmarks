// Keizersgracht 784 · pand 178135 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178135",
  origin: [121758.85,486327.59],
  groundHeight: 43.532,
  groundSamplePoints: [[0.88,-3.049],[1.781,-2.784]],
  groundNapM: 0.542,
  parts: [
  {
    vertices: [
      [-2.299,1.228,-0.55],
      [1.308,2.291,-0.55],
      [2.301,-1.222,-0.55],
      [-1.304,-2.286,-0.55],
      [1.308,2.291,3.187],
      [-2.299,1.228,3.173],
      [2.301,-1.222,3.174],
      [-1.304,-2.286,3.16],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.307,2.29],[-2.299,1.228]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.5,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.299,1.228],[-1.305,-2.286]],
    margin: 0.29,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.48,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-784-12178135-amsterdam",
  name: "Keizersgracht 784 · pand 178135",
  description: "De gevel aan de waterzijde is circa 3,76 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_001459/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
