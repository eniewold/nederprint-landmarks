// Egelantiersgracht 123 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169974",
  origin: [120486.65,487625.87],
  groundHeight: 43.57,
  groundSamplePoints: [[-1.375,3.973],[0.386,4.586],[-3.137,3.361],[-1.72,4.965]],
  groundNapM: 0.58,
  parts: [
  {
    vertices: [
      [-4.451,1.464,-0.55],
      [2.594,3.913,-0.55],
      [4.483,-1.463,-0.55],
      [-2.596,-3.928,-0.55],
      [3.523,1.27,-0.55],
      [-3.578,-1.076,-0.55],
      [2.594,3.913,6.717],
      [-4.451,1.464,6.927],
      [-3.578,-1.076,11.144],
      [-2.596,-3.928,6.363],
      [4.483,-1.463,6.525],
      [3.523,1.27,11.117],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [9,3,2],
      [2,10,9],
      [4,11,10],
      [10,2,4],
      [1,6,4],
      [11,4,6],
      [11,8,9],
      [9,10,11],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.591,3.923],[-4.455,1.473]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.06,0.571],[5.14,6.89,0.571]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.53,
    sill: true,
    ledge: 4.58,
  },
  {
    line: [[-2.6,-3.919],[4.48,-1.454]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.86,0.574],[4.94,6.56,0.574]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-123-amsterdam",
  name: "Egelantiersgracht 123 (Amsterdam)",
  description: "Egelantiersgracht 123 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002803?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
