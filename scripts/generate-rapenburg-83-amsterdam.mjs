// Rapenburg 83 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170683",
  origin: [122457.93,487147.38],
  groundHeight: 44.618,
  groundSamplePoints: [[-2.999,-3.516],[-2.194,-4.201],[-3.805,-2.83],[-3.68,-4.315]],
  groundNapM: 1.628,
  parts: [
  {
    vertices: [
      [-0.514,-3.872,-0.55],
      [-3.734,-1.132,-0.55],
      [0.486,3.827,-0.55],
      [2.551,2.139,-0.55],
      [3.737,1.12,-0.55],
      [-3.734,-1.132,8.525],
      [-0.514,-3.872,8.533],
      [2.551,2.139,8.513],
      [0.486,3.827,8.507],
      [3.737,1.12,8.516],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [2,8,3],
      [7,3,8],
      [8,2,1],
      [1,5,8],
      [3,7,4],
      [9,4,7],
      [4,9,0],
      [6,0,9],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.735,-1.117],[-0.514,-3.858]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.62,0.72],[3.81,5.32,0.65],[6.33,7.85,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.49,
    sill: false,
    ledge: 3.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-83-amsterdam",
  name: "Rapenburg 83 (Amsterdam)",
  description: "Rapenburg 83 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004615?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
