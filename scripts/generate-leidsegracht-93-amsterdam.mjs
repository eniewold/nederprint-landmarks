// Leidsegracht 93 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173460",
  origin: [120570.76,486528.44],
  groundHeight: 43.906,
  groundSamplePoints: [[-3.278,5.728],[-2.567,6.145],[-3.989,5.31],[-2.747,4.822]],
  groundNapM: 0.916,
  parts: [
  {
    vertices: [
      [-0.641,4.491,-0.55],
      [3.515,-2.845,-0.55],
      [0.566,-4.437,-0.55],
      [-3.485,2.82,-0.55],
      [-1.706,3.836,-0.55],
      [2.185,-3.564,-0.55],
      [-2.034,3.648,-0.55],
      [-2.034,3.648,11.718],
      [-3.485,2.82,8.865],
      [-1.706,3.836,11.045],
      [0.566,-4.437,8.484],
      [2.185,-3.564,11.624],
      [3.515,-2.845,8.932],
      [-0.641,4.491,8.82],
    ],
    faces: [
      [6,2,3],
      [4,0,1],
      [2,6,5],
      [5,4,1],
      [4,5,6],
      [3,8,6],
      [7,6,8],
      [6,7,9],
      [9,4,6],
      [10,3,2],
      [3,10,8],
      [12,5,1],
      [5,12,11],
      [0,13,1],
      [12,1,13],
      [4,9,13],
      [13,0,4],
      [10,2,5],
      [5,11,10],
      [11,12,7],
      [9,7,12],
      [13,9,12],
      [8,11,7],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.641,4.493],[-3.485,2.823]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.75,0.72],[4.6,6.4,0.58],[7.16,8.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.71,
    sill: true,
    ledge: 3.99,
    top: {"center":1.65,"width":2.22,"peak":12.56,"eave":9.56,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-93-amsterdam",
  name: "Leidsegracht 93",
  description: "De gevel aan de waterzijde is circa 3,3 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01649/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
