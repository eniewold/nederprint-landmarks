// Pand 12172018 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172018",
  origin: [121849.87,486232.98],
  groundHeight: 44.041,
  groundSamplePoints: [[0.781,-2.76],[1.836,-2.458],[-0.274,-3.062],[1.069,-3.769]],
  groundNapM: 1.051,
  parts: [
  {
    vertices: [
      [1.702,2.068,-0.55],
      [2.519,-0.857,-0.55],
      [-1.701,-2.066,-0.55],
      [-2.531,0.831,-0.55],
      [-1.701,-2.066,3.259],
      [2.519,-0.857,3.161],
      [-2.531,0.831,3.837],
      [1.702,2.068,3.743],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.701,-2.066],[2.519,-0.858]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.6,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.702,2.068],[-2.531,0.831]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.03,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172018-amsterdam",
  name: "Pand 12172018 (Amsterdam)",
  description: "Pand 12172018 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
