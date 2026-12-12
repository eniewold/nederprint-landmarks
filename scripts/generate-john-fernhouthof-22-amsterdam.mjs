// John Fernhouthof 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246406",
  origin: [128431.42,485672.55],
  groundHeight: 43.867,
  groundSamplePoints: [[-4.254,-4.851],[-3.183,-5.791],[-5.325,-3.911],[-4.947,-5.64]],
  groundNapM: 0.877,
  parts: [
  {
    vertices: [
      [1.23,5.709,-0.55],
      [5.513,1.949,-0.55],
      [-1.221,-5.72,-0.55],
      [-5.506,-1.96,-0.55],
      [5.513,1.949,9.903],
      [1.23,5.709,9.891],
      [-1.221,-5.72,8.105],
      [-5.506,-1.96,7.536],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.506,-1.956],[-1.222,-5.716]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.64,0.72],[3.83,5.1,0.65],[6.11,7.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.73,
    sill: false,
    ledge: 2.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-22-amsterdam",
  name: "John Fernhouthof 22",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000565/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
