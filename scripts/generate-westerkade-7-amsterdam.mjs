// Westerkade 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174108",
  origin: [120342.8,487767.22],
  groundHeight: 43.853,
  groundSamplePoints: [[4.071,-1.693],[2.753,-5.005],[5.387,1.619],[5.046,-2.081]],
  groundNapM: 0.863,
  parts: [
  {
    vertices: [
      [-5.411,-5.477,-0.55],
      [-0.243,7.766,-0.55],
      [5.453,5.419,-0.55],
      [2.293,-2.529,-0.55],
      [2.038,-3.049,-0.55],
      [2.069,-3.092,-0.55],
      [0.186,-7.829,-0.55],
      [2.734,-1.42,-0.55],
      [0.186,-7.829,12.839],
      [2.069,-3.092,12.868],
      [2.734,-1.42,12.879],
      [5.453,5.419,12.921],
      [-0.243,7.766,17.6],
      [-5.411,-5.477,17.45],
      [1.111,-0.694,15.514],
      [1.111,-0.694,14.229],
      [0.641,-1.162,14.425],
      [2.734,-1.42,15.879],
      [2.293,-2.529,13.881],
      [2.038,-3.049,12.902],
    ],
    faces: [
      [4,5,6],
      [7,0,1],
      [1,2,7],
      [0,3,4],
      [0,4,6],
      [0,7,3],
      [5,9,8],
      [8,6,5],
      [2,11,10],
      [10,7,2],
      [13,1,0],
      [1,13,12],
      [1,12,11],
      [11,2,1],
      [8,0,6],
      [0,8,13],
      [15,16,14],
      [15,14,17],
      [17,10,15],
      [10,17,18],
      [3,7,10],
      [10,18,3],
      [3,18,19],
      [19,4,3],
      [4,19,9],
      [9,5,4],
      [14,18,17],
      [18,14,16],
      [18,16,19],
      [13,8,19],
      [11,12,15],
      [15,10,11],
      [9,19,8],
      [15,12,16],
      [16,13,19],
      [13,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.182,-7.819],[5.45,5.43]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.6,0.72],[4.68,6.71,0.58],[7.61,9.65,0.58],[10.55,12.58,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.22,
    sill: false,
    ledge: 4.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerkade-7-amsterdam",
  name: "Westerkade 7",
  description: "De gevel aan de waterzijde is circa 14,26 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000442/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
