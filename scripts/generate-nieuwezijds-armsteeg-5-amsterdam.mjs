// Nieuwezijds Armsteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178410",
  origin: [121572.26,487802.61],
  groundHeight: 44.194,
  groundSamplePoints: [[-0.091,3.395],[-1.21,3.295],[1.029,3.495],[-0.184,4.441]],
  groundNapM: 1.204,
  parts: [
  {
    vertices: [
      [-2.209,1.834,-0.55],
      [2.27,2.235,-0.55],
      [2.13,-2.116,-0.55],
      [-2.38,-1.995,-0.55],
      [2.149,-1.551,-0.55],
      [-0.429,-2.046,-0.55],
      [0.22,2.052,-0.55],
      [2.27,2.235,8.495],
      [0.22,2.052,11.721],
      [-2.209,1.834,8.443],
      [-2.38,-1.995,8.145],
      [2.13,-2.116,6.707],
      [2.149,-1.551,7.208],
      [-0.429,-2.046,6.823],
      [-0.429,-2.046,10.772],
      [0.32,-1.296,11.795],
      [0.32,-1.296,7.474],
      [2.149,-1.551,8.945],
      [0.334,-1.762,11.805],
      [0.334,-1.762,7.059],
    ],
    faces: [
      [4,2,5],
      [5,3,0],
      [4,6,1],
      [6,4,5],
      [6,5,0],
      [6,8,7],
      [7,1,6],
      [0,9,6],
      [8,6,9],
      [10,0,3],
      [0,10,9],
      [4,12,11],
      [11,2,4],
      [13,3,5],
      [13,14,10],
      [3,13,10],
      [17,16,12],
      [16,17,15],
      [1,7,12],
      [12,4,1],
      [17,12,7],
      [16,15,18],
      [18,19,16],
      [14,13,19],
      [19,18,14],
      [11,5,2],
      [5,11,13],
      [8,15,17],
      [17,7,8],
      [14,18,15],
      [15,8,9],
      [9,10,14],
      [14,15,9],
      [12,16,19],
      [13,11,19],
      [12,19,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.269,2.25],[-2.21,1.85]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.36,6.04,0.58],[6.94,8.61,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.25,
    sill: true,
    ledge: 3.8,
    top: {"center":2.25,"width":3.42,"peak":11.64,"eave":9.1,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-armsteeg-5-amsterdam",
  name: "Nieuwezijds Armsteeg 5 (Amsterdam)",
  description: "Nieuwezijds Armsteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004688?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
