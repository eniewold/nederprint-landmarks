// John Fernhouthof 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246405",
  origin: [128435.71,485668.79],
  groundHeight: 43.806,
  groundSamplePoints: [[-4.261,-4.851],[-3.19,-5.791],[-5.332,-3.911],[-4.953,-5.64]],
  groundNapM: 0.816,
  parts: [
  {
    vertices: [
      [5.507,1.951,-0.55],
      [-1.227,-5.72,-0.55],
      [-5.511,-1.96,-0.55],
      [1.223,5.709,-0.55],
      [-1.227,-5.72,9.828],
      [5.507,1.951,9.706],
      [1.223,5.709,9.689],
      [-5.511,-1.96,9.811],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.512,-1.956],[-1.228,-5.716]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.32,0.72],[4.51,6.46,0.65],[7.47,9.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.77,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-24-amsterdam",
  name: "John Fernhouthof 24",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000566/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
