// Ad Windighof 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248607",
  origin: [128540.17,485581.19],
  groundHeight: 43.592,
  groundSamplePoints: [[-6.113,0.056],[0.95,-5.985]],
  groundNapM: 0.602,
  parts: [
  {
    vertices: [
      [-2.639,-8.038,-0.55],
      [-7.699,-3.81,-0.55],
      [2.71,8.083,-0.55],
      [7.655,3.718,-0.55],
      [-1.143,3.681,-0.55],
      [3.74,-0.754,-0.55],
      [7.655,3.718,4.547],
      [2.71,8.083,4.496],
      [-1.143,3.681,4.49],
      [-7.699,-3.81,10.369],
      [-2.639,-8.038,10.397],
      [-1.143,3.681,10.339],
      [3.74,-0.754,4.54],
      [3.74,-0.754,10.368],
    ],
    faces: [
      [0,1,4],
      [4,2,3],
      [4,5,0],
      [5,4,3],
      [2,7,3],
      [6,3,7],
      [8,2,4],
      [2,8,7],
      [9,1,0],
      [0,10,9],
      [8,4,1],
      [8,9,11],
      [9,8,1],
      [12,13,10],
      [0,5,12],
      [12,10,0],
      [8,11,12],
      [13,12,11],
      [3,6,12],
      [12,5,3],
      [9,10,11],
      [13,11,10],
      [7,8,6],
      [12,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.699,-3.807],[-2.639,-8.035]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.72],[4.42,6.55,0.65],[7.56,9.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.33,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-1-amsterdam",
  name: "Ad Windighof 1",
  description: "De gevel aan de waterzijde is circa 6,59 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000579/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
