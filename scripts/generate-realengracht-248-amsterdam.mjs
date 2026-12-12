// Realengracht 248 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176983",
  origin: [120968.61,488938.39],
  groundHeight: 44.403,
  groundSamplePoints: [[0.424,-5.041],[2.707,-4.854],[-1.858,-5.229],[0.511,-6.088]],
  groundNapM: 1.413,
  parts: [
  {
    vertices: [
      [-4.871,3.271,-0.55],
      [4.181,4.153,-0.55],
      [4.878,-3.318,-0.55],
      [-4.251,-4.068,-0.55],
      [4.791,-2.384,-0.55],
      [-4.293,-3.578,-0.55],
      [-2.387,3.513,-0.55],
      [1.894,3.931,-0.55],
      [4.791,-2.384,3.204],
      [4.181,4.153,3.185],
      [-2.387,3.513,5.56],
      [-4.871,3.271,3.046],
      [1.894,3.931,5.49],
      [-4.293,-3.578,3.457],
      [-4.293,-3.578,2.972],
      [-4.251,-4.068,2.952],
      [4.878,-3.318,2.801],
      [-3.459,-3.11,3.853],
      [4.791,-2.384,3.766],
      [4.101,-2.333,3.888],
      [-1.858,-1.207,5.641],
      [2.27,-0.866,5.575],
    ],
    faces: [
      [5,2,3],
      [6,5,0],
      [4,7,1],
      [2,5,4],
      [4,6,7],
      [6,4,5],
      [1,9,4],
      [8,4,9],
      [0,11,6],
      [10,6,11],
      [6,10,12],
      [12,7,6],
      [7,12,9],
      [9,1,7],
      [15,5,3],
      [14,15,13],
      [5,15,14],
      [16,3,2],
      [3,16,15],
      [13,17,14],
      [14,0,5],
      [0,14,11],
      [8,19,18],
      [8,18,16],
      [2,4,16],
      [8,16,4],
      [20,10,11],
      [11,14,17],
      [17,20,11],
      [12,10,20],
      [20,21,12],
      [12,21,9],
      [8,9,21],
      [19,8,21],
      [16,18,19],
      [17,21,20],
      [17,13,15],
      [17,16,19],
      [21,17,19],
      [16,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.251,-4.071],[4.879,-3.321]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.69,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.33,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "realengracht-248-amsterdam",
  name: "Realengracht 248",
  description: "De gevel aan de waterzijde is circa 9,16 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001899/pano_0000_001564/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
