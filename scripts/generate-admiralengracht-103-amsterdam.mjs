// Admiralengracht 103 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099671",
  origin: [118883.46,486833.94],
  groundHeight: 43.507,
  groundSamplePoints: [[6.743,1.176],[6.47,2.74],[7.017,-0.388],[7.778,1.357]],
  groundNapM: 0.517,
  parts: [
  {
    vertices: [
      [5.959,-2.193,-0.55],
      [-4.876,-4.086,-0.55],
      [-5.968,2.169,-0.55],
      [4.866,4.061,-0.55],
      [2.294,3.611,-0.55],
      [3.403,-2.64,-0.55],
      [2.304,-2.833,-0.55],
      [-0.805,-3.376,-0.55],
      [-2.019,2.857,-0.55],
      [1.212,3.422,-0.55],
      [4.866,4.061,12.669],
      [2.294,3.611,16.945],
      [-5.968,2.169,12.544],
      [-4.876,-4.086,12.485],
      [5.959,-2.193,12.679],
      [3.403,-2.64,16.929],
      [2.304,-2.833,15.075],
      [1.212,3.422,15.122],
      [-2.019,2.857,15.091],
      [-2.019,2.857,12.705],
      [-0.805,-3.376,12.65],
      [-0.805,-3.376,15.046],
    ],
    faces: [
      [5,3,0],
      [4,5,6],
      [8,7,1],
      [1,2,8],
      [6,9,4],
      [3,5,4],
      [9,7,8],
      [7,9,6],
      [4,11,10],
      [10,3,4],
      [13,2,1],
      [2,13,12],
      [3,10,0],
      [14,0,10],
      [14,5,0],
      [5,14,15],
      [16,6,5],
      [5,15,16],
      [9,17,4],
      [11,4,17],
      [21,19,20],
      [19,21,18],
      [19,18,17],
      [9,8,19],
      [19,17,9],
      [2,12,8],
      [19,8,12],
      [20,7,6],
      [20,16,21],
      [16,20,6],
      [13,1,7],
      [7,20,13],
      [10,11,14],
      [15,14,11],
      [17,16,15],
      [15,11,17],
      [17,18,21],
      [21,16,17],
      [19,12,13],
      [13,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.96,-2.184],[4.867,4.071]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.53,0.65],[7.54,9.69,0.65],[10.7,12.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.49,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-103-amsterdam",
  name: "Admiralengracht 103",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00677/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
