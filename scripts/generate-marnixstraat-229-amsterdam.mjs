// Marnixstraat 229 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168216",
  origin: [120332.08,487756.46],
  groundHeight: 44.28,
  groundSamplePoints: [[-4.032,1.652],[-5.31,-1.579],[-2.755,4.883],[-5.009,2.038]],
  groundNapM: 1.29,
  parts: [
  {
    vertices: [
      [0.287,-7.584,-0.55],
      [-5.328,-5.318,-0.55],
      [-0.218,7.608,-0.55],
      [5.309,5.283,-0.55],
      [-2.87,0.898,-0.55],
      [-2.234,2.506,-0.55],
      [-3.424,-0.504,-0.55],
      [5.309,5.283,17.133],
      [-0.218,7.608,12.645],
      [-2.234,2.506,12.636],
      [0.287,-7.584,17.156],
      [-3.424,-0.504,12.631],
      [-5.328,-5.318,12.622],
      [-2.87,0.898,15.105],
      [-1.874,0.528,13.429],
      [-1.874,0.528,14.96],
      [-1.594,-0.257,13.838],
      [-1.845,0.573,13.436],
      [-1.845,0.573,15.044],
      [-1.282,1.453,13.588],
    ],
    faces: [
      [5,2,3],
      [6,0,1],
      [3,4,5],
      [4,0,6],
      [0,4,3],
      [2,8,3],
      [7,3,8],
      [9,2,5],
      [2,9,8],
      [3,7,0],
      [10,0,7],
      [12,6,1],
      [6,12,11],
      [12,1,0],
      [0,10,12],
      [11,4,6],
      [4,11,13],
      [9,5,4],
      [4,13,9],
      [15,16,14],
      [17,18,15],
      [15,14,17],
      [17,19,18],
      [15,18,13],
      [13,11,16],
      [16,15,13],
      [9,13,19],
      [18,19,13],
      [8,9,19],
      [10,7,16],
      [11,12,16],
      [17,14,16],
      [8,19,7],
      [10,16,12],
      [19,17,16],
      [19,16,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.222,7.618],[-5.332,-5.307]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.52,0.567],[4.6,6.58,0.567],[7.48,9.46,0.567],[10.36,12.34,0.567]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.98,
    sill: false,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-229-amsterdam",
  name: "Marnixstraat 229 (Amsterdam)",
  description: "Marnixstraat 229 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02173/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
