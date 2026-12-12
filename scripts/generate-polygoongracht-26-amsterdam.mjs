// Polygoongracht 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012123624",
  origin: [128756.82,485317.66],
  groundHeight: 43.251,
  groundSamplePoints: [[5.691,0.552],[-0.171,5.697]],
  groundNapM: 0.261,
  parts: [
  {
    vertices: [
      [-7.416,-4.574,-0.55],
      [1.154,5.184,-0.55],
      [3.593,7.927,-0.55],
      [7.428,4.569,-0.55],
      [-3.576,-7.947,-0.55],
      [0.499,-3.312,-0.55],
      [-3.465,-0.077,-0.55],
      [-3.576,-7.947,5.437],
      [0.499,-3.312,5.479],
      [-2.478,-0.617,11.437],
      [-2.478,-0.617,5.479],
      [0.499,-3.312,11.426],
      [3.593,7.927,11.451],
      [1.154,5.184,11.447],
      [7.428,4.569,11.438],
      [-7.416,-4.574,5.436],
      [-3.465,-0.077,5.477],
      [-3.465,-0.077,11.44],
    ],
    faces: [
      [1,2,3],
      [6,4,0],
      [5,1,3],
      [4,6,5],
      [1,5,6],
      [5,8,7],
      [7,4,5],
      [11,10,8],
      [10,11,9],
      [13,2,1],
      [2,13,12],
      [2,12,14],
      [14,3,2],
      [3,14,8],
      [8,5,3],
      [11,8,14],
      [15,0,4],
      [4,7,15],
      [16,1,6],
      [16,17,13],
      [1,16,13],
      [15,6,0],
      [6,15,16],
      [9,16,10],
      [16,9,17],
      [12,13,14],
      [9,11,13],
      [17,9,13],
      [14,13,11],
      [7,8,10],
      [16,15,10],
      [7,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.429,4.572],[3.594,7.93]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.49,0.65],[6.5,8.12,0.65],[9.13,10.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.4,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-26-amsterdam",
  name: "Polygoongracht 26",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/13/TMX7316010203-000363/pano_0000_001706/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
