// John Fernhouthof 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246395",
  origin: [128479.87,485631.5],
  groundHeight: 43.78,
  groundSamplePoints: [[-4.255,-4.852],[-5.325,-3.912],[-3.184,-5.793],[-4.948,-5.641]],
  groundNapM: 0.79,
  parts: [
  {
    vertices: [
      [-1.223,-5.723,-0.55],
      [-5.504,-1.96,-0.55],
      [1.227,5.708,-0.55],
      [5.51,1.946,-0.55],
      [-5.504,-1.96,7.3],
      [-1.223,-5.723,7.254],
      [5.51,1.946,7.085],
      [1.227,5.708,7.066],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.505,-1.957],[-1.223,-5.719]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.61,0.72],[4.8,6.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.22,
    sill: false,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-44-amsterdam",
  name: "John Fernhouthof 44",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000571/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
