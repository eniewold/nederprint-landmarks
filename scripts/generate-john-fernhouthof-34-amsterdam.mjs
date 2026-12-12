// John Fernhouthof 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246400",
  origin: [128458.46,485650.3],
  groundHeight: 43.831,
  groundSamplePoints: [[-4.256,-4.842],[-3.186,-5.782],[-5.327,-3.901],[-4.949,-5.63]],
  groundNapM: 0.841,
  parts: [
  {
    vertices: [
      [-1.223,-5.713,-0.55],
      [-5.506,-1.95,-0.55],
      [1.222,5.713,-0.55],
      [5.506,1.952,-0.55],
      [1.089,-3.078,-0.55],
      [-2.977,0.93,-0.55],
      [-2.977,0.93,9.692],
      [-2.977,0.93,6.731],
      [1.089,-3.078,6.73],
      [1.089,-3.078,9.72],
      [-5.506,-1.95,6.805],
      [1.222,5.713,9.662],
      [5.506,1.952,9.688],
      [-1.223,-5.713,6.798],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [6,7,8],
      [8,9,6],
      [7,5,1],
      [1,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [2,11,3],
      [12,3,11],
      [13,1,0],
      [1,13,10],
      [4,8,0],
      [13,0,8],
      [6,9,12],
      [12,11,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.506,-1.946],[-1.224,-5.709]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.75,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-34-amsterdam",
  name: "John Fernhouthof 34",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000569/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
