// Stadhouderskade 76 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157625",
  origin: [121165.76,485675.73],
  groundHeight: 43.545,
  groundSamplePoints: [[3.064,7.734],[4.767,7.267],[1.36,8.201],[3.342,8.747]],
  groundNapM: 0.555,
  parts: [
  {
    vertices: [
      [-0.698,7.369,-0.55],
      [6.115,5.5,-0.55],
      [0.26,-7.865,-0.55],
      [-5.907,-5.068,-0.55],
      [2.108,6.599,-0.55],
      [-3.296,-6.252,-0.55],
      [2.108,6.599,16.56],
      [2.108,6.599,16.212],
      [-3.296,-6.252,16.348],
      [-3.296,-6.252,16.72],
      [0.26,-7.865,15.945],
      [-0.698,7.369,15.712],
      [-5.907,-5.068,15.847],
      [6.115,5.5,15.734],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [6,7,8],
      [8,9,6],
      [10,5,2],
      [8,10,9],
      [5,10,8],
      [11,0,3],
      [3,12,11],
      [12,3,5],
      [5,8,12],
      [1,13,2],
      [10,2,13],
      [7,6,13],
      [1,4,13],
      [7,13,4],
      [0,11,4],
      [7,4,11],
      [9,10,6],
      [13,6,10],
      [12,8,11],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.114,5.498],[-0.7,7.366]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.44,0.72],[4.52,6.5,0.58],[7.4,9.39,0.58],[10.29,12.27,0.58],[13.17,15.15,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.79,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-76-amsterdam",
  name: "Stadhouderskade 76",
  description: "De gevel aan de waterzijde is circa 7,07 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_00877/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
