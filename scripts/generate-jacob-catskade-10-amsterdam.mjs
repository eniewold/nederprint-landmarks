// Jacob Catskade 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157337",
  origin: [120349.52,488358.64],
  groundHeight: 44.253,
  groundSamplePoints: [[2.733,-7.103],[1.473,-7.588],[3.993,-6.618],[3.11,-8.083]],
  groundNapM: 1.263,
  parts: [
  {
    vertices: [
      [-4.759,4.877,-0.55],
      [0.282,6.818,-0.55],
      [4.767,-4.872,-0.55],
      [-0.272,-6.812,-0.55],
      [1.476,-6.139,-0.55],
      [-0.629,-5.883,-0.55],
      [-4.759,4.877,16.44],
      [-0.629,-5.883,16.71],
      [-0.272,-6.812,14.277],
      [4.767,-4.872,16.807],
      [0.282,6.818,16.514],
      [1.476,-6.139,14.339],
      [1.476,-6.139,16.759],
      [0.476,-5.466,16.727],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [6,0,5],
      [5,7,6],
      [8,5,3],
      [5,8,7],
      [1,10,2],
      [9,2,10],
      [0,6,1],
      [10,1,6],
      [8,3,4],
      [4,11,8],
      [11,12,13],
      [11,4,2],
      [11,9,12],
      [9,11,2],
      [8,13,7],
      [13,8,11],
      [6,7,13],
      [9,10,13],
      [13,12,9],
      [6,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.272,-6.813],[4.768,-4.873]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.8,3.64,0.72],[4.18,6.12,0.58],[7.02,8.96,0.58],[9.86,11.8,0.58],[12.7,14.64,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.56,
    sill: true,
    ledge: 3.9,
    top: {"center":2.7,"width":4.32,"peak":18.5,"eave":15.41,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-10-amsterdam",
  name: "Jacob Catskade 10",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/05/02/TMX7316010203-002554/pano_0000_006701/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
