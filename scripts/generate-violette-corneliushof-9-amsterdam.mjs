// Violette Corneliushof 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248122",
  origin: [128726.57,485424.41],
  groundHeight: 44.633,
  groundSamplePoints: [[-5.743,0.579],[1.394,-5.528]],
  groundNapM: 1.643,
  parts: [
  {
    vertices: [
      [-6.917,-2.802,-0.55],
      [1.83,7.142,-0.55],
      [6.864,2.72,-0.55],
      [0.316,-4.746,-0.55],
      [-1.781,-7.091,-0.55],
      [1.83,7.142,9.01],
      [-6.917,-2.802,8.93],
      [-1.781,-7.091,8.833],
      [0.316,-4.746,8.852],
      [6.864,2.72,8.912],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [6,1,0],
      [1,6,5],
      [7,0,4],
      [0,7,6],
      [3,8,7],
      [7,4,3],
      [1,5,9],
      [9,2,1],
      [2,9,8],
      [8,3,2],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.916,-2.798],[-1.78,-7.088]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.54,0.65],[6.55,8.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.81,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "violette-corneliushof-9-amsterdam",
  name: "Violette Corneliushof 9",
  description: "De gevel aan de waterzijde is circa 6,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000604/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
