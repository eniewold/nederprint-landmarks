// Zwanebloemlaan 5–7 · pand 098784 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098784",
  origin: [127970.09,485493.47],
  groundHeight: 43.209,
  groundSamplePoints: [[7.276,0.543],[-0.409,7.27]],
  groundNapM: 0.219,
  parts: [
  {
    vertices: [
      [-8.879,-4.424,-0.55],
      [-4.956,0.026,-0.55],
      [4.035,10.289,-0.55],
      [9.699,5.34,-0.55],
      [-4.045,-10.293,-0.55],
      [-9.186,-5.788,-0.55],
      [-8.92,-5.491,-0.55],
      [-9.415,-5.054,-0.55],
      [1.361,-4.144,-0.55],
      [-4.463,0.589,-0.55],
      [1.361,-4.144,10.885],
      [1.361,-4.144,9.376],
      [-4.463,0.589,9.344],
      [-4.463,0.589,10.868],
      [-9.186,-5.788,11.011],
      [-4.045,-10.293,11.031],
      [9.699,5.34,9.545],
      [4.035,10.289,9.517],
      [-8.92,-5.491,11.004],
      [-9.415,-5.054,11.002],
      [-8.879,-4.424,10.987],
      [-4.956,0.026,10.882],
    ],
    faces: [
      [2,3,8],
      [6,4,5],
      [6,7,0],
      [8,9,2],
      [0,4,6],
      [8,0,1],
      [9,8,1],
      [4,0,8],
      [12,13,11],
      [10,11,13],
      [14,5,4],
      [4,15,14],
      [2,17,3],
      [16,3,17],
      [18,6,5],
      [5,14,18],
      [19,7,6],
      [6,18,19],
      [20,0,7],
      [7,19,20],
      [12,2,9],
      [2,12,17],
      [12,9,1],
      [12,21,13],
      [21,12,1],
      [21,1,0],
      [0,20,21],
      [11,10,15],
      [4,8,11],
      [11,15,4],
      [3,16,11],
      [11,8,3],
      [18,14,15],
      [20,19,18],
      [10,13,21],
      [18,15,20],
      [21,20,10],
      [10,20,15],
      [17,12,11],
      [11,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.698,5.343],[4.034,10.292]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.23,0.72],[4.42,6.26,0.65],[7.27,9.12,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.48,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-57-12098784-amsterdam",
  name: "Zwanebloemlaan 5–7 · pand 098784",
  description: "De gevel aan de waterzijde is circa 7,52 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000046/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
