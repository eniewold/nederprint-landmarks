// Lange Niezel 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178619",
  origin: [121725.87,487583.68],
  groundHeight: 44.09,
  groundSamplePoints: [[-3.691,-6.558],[-4.72,-5.924],[-2.663,-7.192],[-4.242,-7.452]],
  groundNapM: 1.1,
  parts: [
  {
    vertices: [
      [5.033,4.356,-0.55],
      [-0.95,-6.627,-0.55],
      [-5.04,-4.138,-0.55],
      [0.983,6.61,-0.55],
      [-2.784,-5.51,-0.55],
      [3.28,5.332,-0.55],
      [-2.784,-5.51,12.549],
      [-0.95,-6.627,9.389],
      [5.033,4.356,9.545],
      [0.983,6.61,9.022],
      [-5.04,-4.138,9.056],
      [3.28,5.332,12.5],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [7,4,1],
      [4,7,6],
      [0,8,7],
      [7,1,0],
      [9,3,2],
      [2,10,9],
      [10,2,4],
      [4,6,10],
      [5,11,8],
      [8,0,5],
      [3,9,5],
      [11,5,9],
      [6,7,8],
      [8,11,6],
      [11,9,10],
      [10,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.04,-4.141],[-0.926,-6.676]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.13,0.524],[4.6,6.63,0.524],[7.64,9.67,0.524]],
    depth: 0.41,
    arch: 0,
    crown: 10.03,
    sill: false,
    ledge: 3.65,
    top: {"center":2.42,"width":3.75,"peak":13.78,"eave":9.88,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-niezel-11-amsterdam",
  name: "Lange Niezel 11 (Amsterdam)",
  description: "Lange Niezel 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01801/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004171?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
