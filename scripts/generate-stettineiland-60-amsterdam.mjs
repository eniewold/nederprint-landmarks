// Stettineiland 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247657",
  origin: [120460.96,489710.04],
  groundHeight: 43.023,
  groundSamplePoints: [[-2.862,-2.401],[-3.667,-3.074]],
  groundNapM: 0.033,
  parts: [
  {
    vertices: [
      [-5.377,2.714,-0.55],
      [-1.744,5.785,-0.55],
      [5.373,-2.723,-0.55],
      [1.724,-5.775,-0.55],
      [-3.634,0.63,-0.55],
      [0.022,3.675,-0.55],
      [2.752,0.411,-0.55],
      [-0.899,-2.641,-0.55],
      [0.022,3.675,7.722],
      [-1.744,5.785,7.877],
      [2.752,0.411,13.296],
      [0.022,3.675,9.482],
      [-0.899,-2.641,13.304],
      [1.724,-5.775,9.576],
      [-3.634,0.63,9.482],
      [-3.634,0.63,7.562],
      [-5.377,2.714,7.715],
      [5.373,-2.723,9.568],
    ],
    faces: [
      [0,1,5],
      [3,6,2],
      [6,3,7],
      [4,0,5],
      [6,7,5],
      [7,4,5],
      [1,9,8],
      [8,5,1],
      [8,11,10],
      [6,5,8],
      [8,10,6],
      [13,7,3],
      [7,13,12],
      [15,4,7],
      [15,12,14],
      [12,15,7],
      [15,0,4],
      [0,15,16],
      [15,14,8],
      [11,8,14],
      [0,16,1],
      [9,1,16],
      [17,3,2],
      [3,17,13],
      [6,10,17],
      [17,2,6],
      [15,8,16],
      [9,16,8],
      [13,17,10],
      [10,12,13],
      [11,14,12],
      [12,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.724,-5.779],[5.374,-2.726]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.34,0.65],[7.35,9.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.01,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-60-amsterdam",
  name: "Stettineiland 60",
  description: "De gevel aan de waterzijde is circa 4,76 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/06/21/TMX7316010203-000802/pano_0000_001036/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
