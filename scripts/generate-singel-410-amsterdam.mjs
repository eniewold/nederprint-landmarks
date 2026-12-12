// Singel 410 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177129",
  origin: [120958.95,486886.87],
  groundHeight: 44.47,
  groundSamplePoints: [[6.471,-0.684],[6.595,0.457],[6.346,-1.826],[7.515,-0.798]],
  groundNapM: 1.48,
  parts: [
  {
    vertices: [
      [3.436,-2.719,-0.55],
      [3.447,-2.569,-0.55],
      [-5.218,-1.855,-0.55],
      [-5.205,-1.757,-0.55],
      [-5.316,-1.747,-0.55],
      [-4.848,2.786,-0.55],
      [5.378,1.729,-0.55],
      [4.88,-2.836,-0.55],
      [-5.103,0.313,-0.55],
      [5.142,-0.433,-0.55],
      [3.447,-2.569,11.805],
      [3.436,-2.719,11.558],
      [4.88,-2.836,11.532],
      [5.142,-0.433,15.537],
      [5.378,1.729,11.903],
      [-4.848,2.786,11.418],
      [-5.103,0.313,15.572],
      [-5.316,-1.747,12.14],
      [-5.205,-1.757,12.137],
      [-5.218,-1.855,11.972],
    ],
    faces: [
      [1,2,3],
      [3,4,8],
      [1,6,9],
      [1,7,0],
      [1,3,8],
      [6,1,5],
      [7,1,9],
      [5,1,8],
      [11,1,0],
      [1,11,10],
      [12,0,7],
      [0,12,11],
      [6,14,9],
      [13,9,14],
      [5,15,6],
      [14,6,15],
      [9,13,12],
      [12,7,9],
      [17,8,4],
      [8,17,16],
      [18,4,3],
      [4,18,17],
      [15,5,8],
      [8,16,15],
      [19,3,2],
      [3,19,18],
      [10,2,1],
      [2,10,19],
      [14,15,13],
      [16,13,15],
      [10,11,12],
      [10,13,16],
      [16,17,18],
      [18,19,10],
      [13,10,12],
      [16,18,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.88,-2.821],[5.378,1.745]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.43,0.72],[4.51,6.42,0.58],[7.32,9.24,0.58],[10.14,12.05,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.69,
    sill: true,
    ledge: 3.95,
    top: {"center":2.3,"width":3.51,"peak":16.94,"eave":12.54,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-410-amsterdam",
  name: "Singel 410",
  description: "De gevel aan de waterzijde is circa 4,59 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track16_Sphere_00035/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
