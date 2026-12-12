// Peter Wotkehof 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239015",
  origin: [128276.59,485734.19],
  groundHeight: 43.259,
  groundSamplePoints: [[-4.382,-1.142],[0.632,4.436]],
  groundNapM: 0.269,
  parts: [
  {
    vertices: [
      [5.381,-1.532,-0.55],
      [2.147,-5.079,-0.55],
      [-5.369,1.517,-0.55],
      [-2.138,5.066,-0.55],
      [3.894,-0.226,-0.55],
      [0.433,-3.575,-0.55],
      [0.433,-3.575,10.37],
      [0.433,-3.575,7.472],
      [3.894,-0.226,7.34],
      [3.894,-0.226,10.336],
      [-2.138,5.066,10.516],
      [2.147,-5.079,7.626],
      [-5.369,1.517,10.544],
      [5.381,-1.532,7.474],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,5,1],
      [1,11,7],
      [7,2,5],
      [7,6,12],
      [2,7,12],
      [10,3,2],
      [2,12,10],
      [0,13,1],
      [11,1,13],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,12,6],
      [7,11,8],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.138,5.071],[-5.37,1.522]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,2.16,0.72],[3.91,5.3,0.65],[6.31,7.71,0.65],[8.72,10.12,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.48,
    sill: false,
    ledge: 2.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-17-amsterdam",
  name: "Peter Wotkehof 17",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000004/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
