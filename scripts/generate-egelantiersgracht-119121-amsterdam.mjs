// Egelantiersgracht 119–121 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169900",
  origin: [120493.78,487628.51],
  groundHeight: 43.557,
  groundSamplePoints: [[1.316,-4.148],[-0.446,-4.758],[3.078,-3.536],[1.66,-5.139]],
  groundNapM: 0.567,
  parts: [
  {
    vertices: [
      [1.327,3.312,-0.55],
      [0.843,4.72,-0.55],
      [2.016,5.129,-0.55],
      [4.402,-1.659,-0.55],
      [-2.647,-4.103,-0.55],
      [-4.536,1.273,-0.55],
      [2.521,3.693,-0.55],
      [4.212,-1.121,-0.55],
      [-3.609,-1.364,-0.55],
      [2.521,3.693,6.975],
      [2.016,5.129,4.573],
      [0.843,4.72,4.546],
      [1.327,3.312,6.898],
      [-4.536,1.273,6.765],
      [4.212,-1.121,7.103],
      [4.402,-1.659,6.201],
      [-2.647,-4.103,6.583],
      [-3.609,-1.364,11.177],
      [0.929,0.33,11.108],
    ],
    faces: [
      [0,1,2],
      [0,6,7],
      [7,3,4],
      [8,5,0],
      [6,0,2],
      [7,4,8],
      [8,0,7],
      [2,10,6],
      [9,6,10],
      [11,1,0],
      [0,12,11],
      [1,11,2],
      [10,2,11],
      [5,13,0],
      [12,0,13],
      [6,9,7],
      [14,7,9],
      [7,14,15],
      [15,3,7],
      [15,4,3],
      [4,15,16],
      [16,8,4],
      [8,16,17],
      [13,5,8],
      [8,17,13],
      [14,9,18],
      [14,16,15],
      [16,14,18],
      [16,18,17],
      [10,11,12],
      [18,9,12],
      [13,17,12],
      [10,12,9],
      [18,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.65,-4.094],[4.398,-1.65]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.77,0.571],[4.85,6.43,0.571]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.07,
    sill: true,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-119121-amsterdam",
  name: "Egelantiersgracht 119–121 (Amsterdam)",
  description: "Egelantiersgracht 119–121 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002803?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
