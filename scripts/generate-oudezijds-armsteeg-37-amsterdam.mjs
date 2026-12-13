// Oudezijds Armsteeg 3–7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178070",
  origin: [121767.86,487655.43],
  groundHeight: 44.41,
  groundSamplePoints: [[-2.795,-4.314],[-4.56,-3.257],[-1.03,-5.372],[-3.334,-5.215]],
  groundNapM: 1.42,
  parts: [
  {
    vertices: [
      [1.429,-5.268,-0.55],
      [-0.633,-4.032,-0.55],
      [-0.582,-3.947,-0.55],
      [-4.186,-1.789,-0.55],
      [-4.237,-1.874,-0.55],
      [-5.63,-1.039,-0.55],
      [-2.183,4.716,-0.55],
      [0.7,2.915,-0.55],
      [1.407,4.093,-0.55],
      [5.55,1.609,-0.55],
      [-4.237,-1.874,10.556],
      [-4.186,-1.789,10.554],
      [1.407,4.093,10.442],
      [0.7,2.915,10.462],
      [5.55,1.609,10.448],
      [-0.633,-4.032,10.561],
      [1.429,-5.268,10.564],
      [-0.582,-3.947,10.559],
      [-2.183,4.716,10.457],
      [-5.63,-1.039,10.554],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [3,6,7],
      [7,8,9],
      [9,0,2],
      [6,3,5],
      [7,9,2],
      [2,3,7],
      [3,11,4],
      [10,4,11],
      [12,8,7],
      [7,13,12],
      [8,12,9],
      [14,9,12],
      [15,1,0],
      [0,16,15],
      [17,2,1],
      [1,15,17],
      [6,18,7],
      [13,7,18],
      [19,5,4],
      [4,10,19],
      [18,6,5],
      [5,19,18],
      [11,3,2],
      [2,17,11],
      [9,14,0],
      [16,0,14],
      [17,15,16],
      [19,10,11],
      [13,18,11],
      [14,12,13],
      [17,16,14],
      [19,11,18],
      [17,14,13],
      [13,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.631,-1.041],[1.429,-5.271]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.29,0.616],[4.48,6.67,0.616],[7.68,9.87,0.616]],
    depth: 0.41,
    arch: 0,
    crown: 10.51,
    sill: false,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-armsteeg-37-amsterdam",
  name: "Oudezijds Armsteeg 3–7 (Amsterdam)",
  description: "Oudezijds Armsteeg 3–7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004694?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
