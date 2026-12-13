// Roomolenstraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168214",
  origin: [121271.56,487953.48],
  groundHeight: 43.492,
  groundSamplePoints: [[2.117,3.42],[0.426,4.581],[3.808,2.259],[2.711,4.286]],
  groundNapM: 0.502,
  parts: [
  {
    vertices: [
      [-4.769,0.056,-0.55],
      [-2.13,4.506,-0.55],
      [-2.027,4.624,-0.55],
      [4.69,0.105,-0.55],
      [4.737,-0.02,-0.55],
      [1.959,-4.705,-0.55],
      [-2.881,3.241,-0.55],
      [3.926,-1.387,-0.55],
      [-2.13,4.506,12.848],
      [-2.881,3.241,15.125],
      [4.69,0.105,12.506],
      [-2.027,4.624,12.607],
      [-4.769,0.056,10.502],
      [4.737,-0.02,12.625],
      [1.959,-4.705,10.268],
      [3.926,-1.387,15.085],
    ],
    faces: [
      [3,1,2],
      [7,3,4],
      [7,5,0],
      [1,3,6],
      [6,3,7],
      [6,7,0],
      [8,1,6],
      [6,9,8],
      [2,11,10],
      [10,3,2],
      [11,2,1],
      [1,8,11],
      [12,6,0],
      [6,12,9],
      [3,10,4],
      [13,4,10],
      [14,0,5],
      [0,14,12],
      [7,15,14],
      [14,5,7],
      [4,13,7],
      [15,7,13],
      [14,15,9],
      [9,12,14],
      [8,9,15],
      [10,11,15],
      [15,13,10],
      [8,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.735,-0.015],[-2.029,4.629]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.65,0.615],[4.73,6.8,0.58],[7.7,9.78,0.58],[10.68,12.75,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.39,
    sill: true,
    ledge: 4.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "roomolenstraat-17-amsterdam",
  name: "Roomolenstraat 17 (Amsterdam)",
  description: "Roomolenstraat 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004414?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
