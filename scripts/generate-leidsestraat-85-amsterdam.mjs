// Leidsestraat 85 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174487",
  origin: [120738.58,486437.73],
  groundHeight: 44.697,
  groundSamplePoints: [[-5.703,6.396],[-6.352,5.865],[-5.054,6.926],[-5.038,5.583]],
  groundNapM: 1.707,
  parts: [
  {
    vertices: [
      [5.435,-3.349,-0.55],
      [2.829,-5.628,-0.55],
      [-5.481,3.462,-0.55],
      [-2.886,5.584,-0.55],
      [3.538,-1.311,-0.55],
      [0.965,-3.59,-0.55],
      [-4.556,4.22,-0.55],
      [2.829,-5.628,6.341],
      [5.435,-3.349,8.069],
      [0.965,-3.59,6.946],
      [-5.481,3.462,11.647],
      [0.965,-3.59,11.21],
      [-2.886,5.584,15.225],
      [-4.556,4.22,14.782],
      [1.975,-2.695,14.758],
      [1.975,-2.695,7.621],
      [3.538,-1.311,8.665],
      [3.538,-1.311,15.188],
    ],
    faces: [
      [6,3,4],
      [4,0,1],
      [5,2,6],
      [5,4,1],
      [4,5,6],
      [7,1,0],
      [0,8,7],
      [7,5,1],
      [5,7,9],
      [9,2,5],
      [9,11,10],
      [2,9,10],
      [6,13,3],
      [12,3,13],
      [14,15,16],
      [16,17,14],
      [4,16,8],
      [8,0,4],
      [2,10,6],
      [13,6,10],
      [3,12,16],
      [16,4,3],
      [17,16,12],
      [11,9,15],
      [15,14,11],
      [10,14,13],
      [14,10,11],
      [13,14,12],
      [17,12,14],
      [8,16,15],
      [9,7,15],
      [8,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.886,5.599],[-5.481,3.477]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.75,0.72],[4.83,6.97,0.58],[7.87,10.02,0.58],[10.92,13.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.7,
    sill: true,
    ledge: 4.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-85-amsterdam",
  name: "Leidsestraat 85 (Amsterdam)",
  description: "Leidsestraat 85 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_002390/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
