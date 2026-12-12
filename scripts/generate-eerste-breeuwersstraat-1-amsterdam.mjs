// Eerste Breeuwersstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173329",
  origin: [120835.83,488833.2],
  groundHeight: 44.452,
  groundSamplePoints: [[3.975,-0.305],[3.84,-2.05],[4.11,1.44],[5.022,-0.386]],
  groundNapM: 1.462,
  parts: [
  {
    vertices: [
      [-2.376,3.681,-0.55],
      [2.899,3.292,-0.55],
      [2.36,-3.689,-0.55],
      [-2.894,-3.301,-0.55],
      [2.255,3.339,-0.55],
      [1.402,-3.618,-0.55],
      [1.402,-3.618,14.5],
      [1.402,-3.618,12.069],
      [2.255,3.339,12.016],
      [2.255,3.339,14.203],
      [2.36,-3.689,12.028],
      [-2.376,3.681,14.293],
      [-2.894,-3.301,14.583],
      [2.899,3.292,11.989],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [8,9,7],
      [6,7,9],
      [10,5,2],
      [5,10,7],
      [11,0,3],
      [3,12,11],
      [7,3,5],
      [7,6,12],
      [3,7,12],
      [1,13,2],
      [10,2,13],
      [4,8,13],
      [13,1,4],
      [0,11,8],
      [8,4,0],
      [9,8,11],
      [7,10,8],
      [13,8,10],
      [12,6,11],
      [9,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.359,-3.691],[2.899,3.289]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,4.63,0.72],[5.71,8.21,0.58],[9.11,11.62,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.98,
    sill: true,
    ledge: 4.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-breeuwersstraat-1-amsterdam",
  name: "Eerste Breeuwersstraat 1",
  description: "De gevel aan de waterzijde is circa 7,0 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00775/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
