// Eerste Tuindwarsstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169263",
  origin: [120730.85,487850.85],
  groundHeight: 43.609,
  groundSamplePoints: [[1.311,-4.093],[3.501,-3.373],[-0.879,-4.813],[1.639,-5.09]],
  groundNapM: 0.619,
  parts: [
  {
    vertices: [
      [-5.289,1.337,-0.55],
      [2.072,3.819,-0.55],
      [3.478,4.268,-0.55],
      [5.271,-1.363,-0.55],
      [-3.488,-4.242,-0.55],
      [-4.332,-1.631,-0.55],
      [-4.227,-1.598,-0.55],
      [-4.738,-0.373,-0.55],
      [4.495,1.076,-0.55],
      [-3.488,-4.242,9.861],
      [5.271,-1.363,10.149],
      [2.072,3.819,9.338],
      [-5.289,1.337,9.782],
      [-4.738,-0.373,12.95],
      [3.478,4.268,9.298],
      [4.495,1.076,15.204],
      [-4.332,-1.631,15.28],
      [-4.227,-1.598,15.279],
    ],
    faces: [
      [8,1,2],
      [6,8,3],
      [6,4,5],
      [1,7,0],
      [6,1,8],
      [4,6,3],
      [1,6,7],
      [9,4,3],
      [3,10,9],
      [0,12,11],
      [11,1,0],
      [12,0,7],
      [7,13,12],
      [1,11,14],
      [14,2,1],
      [2,14,8],
      [15,8,14],
      [8,15,10],
      [10,3,8],
      [9,5,4],
      [5,9,16],
      [13,7,6],
      [6,17,13],
      [5,16,17],
      [17,6,5],
      [11,12,13],
      [15,14,11],
      [13,17,11],
      [15,11,17],
      [17,16,9],
      [9,10,15],
      [15,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.291,1.329],[-3.49,-4.25]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.13,0.623],[4.08,5.58,0.58],[6.6,8.09,0.58],[8.99,10.48,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.84,
    sill: true,
    ledge: 3.37,
    top: {"center":2.93,"width":4.78,"peak":17.48,"eave":10.69,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.49,-4.25],[5.27,-1.371]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.97,0.549],[5.05,7.21,0.549],[8.11,10.26,0.549]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-tuindwarsstraat-21-amsterdam",
  name: "Eerste Tuindwarsstraat 21 (Amsterdam)",
  description: "Eerste Tuindwarsstraat 21 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00655/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002561?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
