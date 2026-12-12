// Ad Windighof 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249768",
  origin: [128569.06,485559.7],
  groundHeight: 43.912,
  groundSamplePoints: [[-6.05,-6.887],[-7.294,-5.796],[-4.806,-7.979]],
  groundNapM: 0.922,
  parts: [
  {
    vertices: [
      [2.488,7.659,-0.55],
      [2.771,7.977,-0.55],
      [7.653,3.693,-0.55],
      [-2.671,-8.06,-0.55],
      [-7.647,-3.693,-0.55],
      [2.389,7.733,-0.55],
      [1.36,-3.471,-0.55],
      [-3.356,1.193,-0.55],
      [1.36,-3.471,9.697],
      [1.36,-3.471,6.826],
      [7.653,3.693,9.701],
      [-3.356,1.193,9.647],
      [-3.356,1.193,6.717],
      [-7.647,-3.693,6.672],
      [2.389,7.733,9.65],
      [-2.671,-8.06,6.784],
      [2.488,7.659,9.651],
      [2.771,7.977,9.652],
    ],
    faces: [
      [0,1,2],
      [6,3,4],
      [0,7,5],
      [6,0,2],
      [7,6,4],
      [0,6,7],
      [2,10,9],
      [9,6,2],
      [8,9,10],
      [11,12,9],
      [9,8,11],
      [13,7,4],
      [7,13,12],
      [12,5,7],
      [12,11,14],
      [5,12,14],
      [13,4,3],
      [3,15,13],
      [6,9,15],
      [15,3,6],
      [5,14,0],
      [16,0,14],
      [1,17,2],
      [10,2,17],
      [16,1,0],
      [1,16,17],
      [12,13,9],
      [15,9,13],
      [8,10,16],
      [14,11,16],
      [17,16,10],
      [8,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.648,-3.689],[-2.671,-8.056]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.65,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-4-amsterdam",
  name: "Ad Windighof 4",
  description: "De gevel aan de waterzijde is circa 6,62 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000583/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
