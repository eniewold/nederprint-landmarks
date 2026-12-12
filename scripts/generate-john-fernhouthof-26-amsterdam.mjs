// John Fernhouthof 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246404",
  origin: [128440.03,485664.98],
  groundHeight: 43.731,
  groundSamplePoints: [[-4.18,-4.904],[-5.309,-3.912],[-3.05,-5.895],[-4.872,-5.693]],
  groundNapM: 0.741,
  parts: [
  {
    vertices: [
      [-5.547,-1.91,-0.55],
      [1.187,5.761,-0.55],
      [5.547,1.939,-0.55],
      [-0.448,-4.887,-0.55],
      [-0.283,-5.027,-0.55],
      [-1.029,-5.876,-0.55],
      [-0.283,-5.027,9.877],
      [-0.448,-4.887,9.876],
      [-1.029,-5.876,9.885],
      [1.187,5.761,9.783],
      [-5.547,-1.91,9.858],
      [5.547,1.939,9.809],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,4],
      [6,4,7],
      [4,6,5],
      [8,5,6],
      [9,1,0],
      [0,10,9],
      [1,9,2],
      [11,2,9],
      [2,11,3],
      [7,3,11],
      [10,0,5],
      [5,8,10],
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
    line: [[-5.548,-1.906],[-1.03,-5.872]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.21,0.65],[7.22,9.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.82,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-26-amsterdam",
  name: "John Fernhouthof 26",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000566/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
