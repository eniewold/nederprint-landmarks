// Nicolaas Hennemanhof 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012134666",
  origin: [128085.98,485573.98],
  groundHeight: 43.488,
  groundSamplePoints: [[4.659,1.301],[5.125,1.841],[4.193,0.76],[5.122,2.174]],
  groundNapM: 0.498,
  parts: [
  {
    vertices: [
      [-5.048,-1.889,-0.55],
      [1.815,5.663,-0.55],
      [4.569,3.259,-0.55],
      [2.706,1.098,-0.55],
      [3.819,0.121,-0.55],
      [-1.044,-5.428,-0.55],
      [3.819,0.121,9.357],
      [2.706,1.098,9.358],
      [-1.044,-5.428,9.41],
      [1.815,5.663,9.341],
      [-5.048,-1.889,9.415],
      [4.569,3.259,9.337],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,6],
      [6,4,3],
      [4,6,5],
      [8,5,6],
      [9,1,0],
      [0,10,9],
      [1,9,11],
      [11,2,1],
      [2,11,3],
      [7,3,11],
      [8,0,5],
      [0,8,10],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.094,-4.468],[4.542,3.233]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.89,0.72],[4.08,5.87,0.65],[6.88,8.67,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.31,
    sill: false,
    ledge: 3.41,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-hennemanhof-16-amsterdam",
  name: "Nicolaas Hennemanhof 16",
  description: "De gevel aan de waterzijde is circa 10,17 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000028/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
