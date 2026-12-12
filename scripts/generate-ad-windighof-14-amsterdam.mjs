// Ad Windighof 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012245322",
  origin: [128668.29,485473.65],
  groundHeight: 44.045,
  groundSamplePoints: [[1.182,-5.735],[1.972,-6.427]],
  groundNapM: 1.055,
  parts: [
  {
    vertices: [
      [-7.152,-3.122,-0.55],
      [2.052,7.376,-0.55],
      [2.106,7.3,-0.55],
      [2.227,7.437,-0.55],
      [7.154,3.128,-0.55],
      [-2.164,-7.507,-0.55],
      [4.051,5.843,-0.55],
      [-3.999,0.475,-0.55],
      [-7.152,-3.122,10.601],
      [-2.164,-7.507,10.601],
      [-3.999,0.475,10.716],
      [-3.999,0.475,13.968],
      [0.602,-2.54,10.735],
      [0.602,-2.54,13.841],
      [7.154,3.128,10.942],
      [4.051,5.843,10.942],
      [2.227,7.437,13.979],
      [2.106,7.3,13.978],
      [2.052,7.376,13.981],
      [4.051,5.843,13.921],
    ],
    faces: [
      [7,6,4],
      [7,5,0],
      [2,7,1],
      [6,2,3],
      [6,7,2],
      [7,4,5],
      [8,0,5],
      [5,9,8],
      [8,7,0],
      [7,8,10],
      [13,10,12],
      [10,13,11],
      [4,14,9],
      [9,5,4],
      [6,15,14],
      [14,4,6],
      [17,3,2],
      [3,17,16],
      [1,18,17],
      [17,2,1],
      [10,1,7],
      [10,11,18],
      [1,10,18],
      [15,19,13],
      [13,12,15],
      [3,16,15],
      [15,6,3],
      [19,15,16],
      [10,8,12],
      [14,15,12],
      [9,12,8],
      [9,14,12],
      [11,13,19],
      [17,18,11],
      [19,16,17],
      [17,11,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.152,-3.118],[-2.163,-7.504]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.71,0.65],[7.72,9.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.57,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-14-amsterdam",
  name: "Ad Windighof 14",
  description: "De gevel aan de waterzijde is circa 6,64 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000596/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
