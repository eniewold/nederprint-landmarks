// Pand 12177030 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177030",
  origin: [120859.63,488561.13],
  groundHeight: 45.165,
  groundSamplePoints: [[-1.785,-1.896],[-0.975,-2.641],[-2.595,-1.151],[-2.496,-2.669]],
  groundNapM: 2.175,
  parts: [
  {
    vertices: [
      [2.473,-0.596,-0.55],
      [0.748,-2.388,-0.55],
      [-2.491,0.591,-0.55],
      [-0.726,2.386,-0.55],
      [0.748,-2.388,2.796],
      [2.473,-0.596,2.798],
      [-0.726,2.386,2.766],
      [-2.491,0.591,2.764],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.491,0.588],[0.749,-2.392]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177030-amsterdam",
  name: "Pand 12177030 (Amsterdam)",
  description: "Pand 12177030 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
