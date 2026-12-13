// Pand 12178978 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178978",
  origin: [121732.8,486417.66],
  groundHeight: 43.694,
  groundSamplePoints: [[-0.801,2.783],[1.026,3.295],[-2.629,2.271],[-1.084,3.794]],
  groundNapM: 0.704,
  parts: [
  {
    vertices: [
      [4.109,-0.425,-0.55],
      [-3.187,-2.544,-0.55],
      [-4.09,0.447,-0.55],
      [3.22,2.495,-0.55],
      [-3.187,-2.544,3.704],
      [4.109,-0.425,3.745],
      [3.22,2.495,3.725],
      [-4.09,0.447,3.684],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.218,2.507],[-4.092,0.459]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.092,0.459],[-3.189,-2.533]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.01,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178978-amsterdam",
  name: "Pand 12178978 (Amsterdam)",
  description: "Pand 12178978 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
