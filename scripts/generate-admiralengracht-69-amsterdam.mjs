// Admiralengracht 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012124143",
  origin: [118897.78,486717.19],
  groundHeight: 43.577,
  groundSamplePoints: [[7.291,0.74],[7.466,-1.0],[7.116,2.481],[8.336,0.845]],
  groundNapM: 0.587,
  parts: [
  {
    vertices: [
      [-6.305,2.867,-0.55],
      [5.599,4.076,-0.55],
      [6.299,-2.885,-0.55],
      [-5.598,-4.096,-0.55],
      [-2.428,-3.774,-0.55],
      [-3.342,3.169,-0.55],
      [1.939,3.704,-0.55],
      [2.919,3.804,-0.55],
      [3.598,-3.16,-0.55],
      [2.528,-3.269,-0.55],
      [5.599,4.076,12.279],
      [2.919,3.804,16.767],
      [6.299,-2.885,12.413],
      [1.939,3.704,15.117],
      [-3.342,3.169,12.454],
      [-3.342,3.169,14.968],
      [2.528,-3.269,15.133],
      [3.598,-3.16,16.935],
      [-2.428,-3.774,14.993],
      [-2.428,-3.774,12.48],
      [-6.305,2.867,12.417],
      [-5.598,-4.096,12.44],
    ],
    faces: [
      [5,3,0],
      [4,5,6],
      [7,1,2],
      [6,9,4],
      [3,5,4],
      [8,7,2],
      [9,6,8],
      [7,8,6],
      [7,11,10],
      [10,1,7],
      [1,10,2],
      [12,2,10],
      [14,15,13],
      [6,5,14],
      [14,13,6],
      [6,13,7],
      [11,7,13],
      [16,9,8],
      [8,17,16],
      [19,4,9],
      [19,16,18],
      [16,19,9],
      [12,8,2],
      [8,12,17],
      [0,20,5],
      [14,5,20],
      [20,0,3],
      [3,21,20],
      [15,14,19],
      [19,18,15],
      [21,3,4],
      [4,19,21],
      [12,10,11],
      [11,17,12],
      [13,16,17],
      [17,11,13],
      [16,13,18],
      [15,18,13],
      [14,20,21],
      [21,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.298,-2.876],[5.598,4.086]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.36,0.65],[7.37,9.43,0.65],[10.44,12.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.14,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-69-amsterdam",
  name: "Admiralengracht 69",
  description: "De gevel aan de waterzijde is circa 7,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00701/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
