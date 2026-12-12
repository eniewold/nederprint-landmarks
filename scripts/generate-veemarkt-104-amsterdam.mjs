// Veemarkt 104 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087575",
  origin: [124435.89,486723.82],
  groundHeight: 44.126,
  groundSamplePoints: [[0.031,-7.356],[-1.853,-7.365],[1.916,-7.348],[0.036,-8.406]],
  groundNapM: 1.136,
  parts: [
  {
    vertices: [
      [3.795,-5.981,-0.55],
      [-3.744,-6.013,-0.55],
      [-3.798,6.002,-0.55],
      [3.741,6.036,-0.55],
      [0.682,6.023,-0.55],
      [3.763,1.019,-0.55],
      [0.682,6.023,5.831],
      [0.682,6.023,4.461],
      [0.607,0.787,4.515],
      [0.607,0.787,5.819],
      [3.763,1.019,4.533],
      [3.763,1.019,6.677],
      [-3.798,6.002,4.434],
      [-3.744,-6.013,4.559],
      [3.795,-5.981,4.606],
      [3.741,6.036,6.662],
    ],
    faces: [
      [5,2,4],
      [4,3,5],
      [5,0,1],
      [2,5,1],
      [6,7,8],
      [8,9,6],
      [9,8,10],
      [10,11,9],
      [12,2,1],
      [1,13,12],
      [13,1,0],
      [0,14,13],
      [2,12,4],
      [7,4,12],
      [7,6,15],
      [3,4,7],
      [7,15,3],
      [3,15,10],
      [10,5,3],
      [11,10,15],
      [5,10,0],
      [14,0,10],
      [6,9,11],
      [11,15,6],
      [12,13,8],
      [8,7,12],
      [14,10,8],
      [14,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.744,-6.023],[3.795,-5.99]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.89,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.53,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-104-amsterdam",
  name: "Veemarkt 104",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000230/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
