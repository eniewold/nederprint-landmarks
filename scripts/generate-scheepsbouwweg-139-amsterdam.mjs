// Scheepsbouwweg 139 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249149",
  origin: [121799.84,491076.33],
  groundHeight: 44.232,
  groundSamplePoints: [[7.528,-2.083],[7.828,-0.998],[7.228,-3.168],[6.516,-1.803]],
  groundNapM: 1.242,
  parts: [
  {
    vertices: [
      [-5.81,-0.71,-0.55],
      [-4.607,3.627,-0.55],
      [5.815,0.742,-0.55],
      [4.616,-3.598,-0.55],
      [-1.999,2.905,-0.55],
      [-3.999,-1.211,-0.55],
      [-4.607,3.627,3.637],
      [-5.81,-0.71,3.639],
      [-3.999,-1.211,3.602],
      [-3.999,-1.211,6.92],
      [4.616,-3.598,7.046],
      [5.815,0.742,7.05],
      [-1.999,2.905,3.584],
      [-1.999,2.905,6.935],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [6,1,0],
      [0,7,6],
      [8,0,5],
      [0,8,7],
      [8,5,3],
      [8,10,9],
      [10,8,3],
      [2,11,10],
      [10,3,2],
      [12,13,11],
      [2,4,12],
      [12,11,2],
      [13,12,8],
      [8,9,13],
      [1,6,12],
      [12,4,1],
      [10,11,13],
      [13,9,10],
      [7,8,6],
      [12,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.615,-3.613],[5.815,0.727]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.72],[4.42,6.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.0,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-139-amsterdam",
  name: "Scheepsbouwweg 139",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00405/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
