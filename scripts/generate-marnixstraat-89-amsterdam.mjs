// Marnixstraat 89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173333",
  origin: [120568.42,488333.61],
  groundHeight: 43.004,
  groundSamplePoints: [[7.293,-2.883],[7.845,-1.484],[6.741,-4.282],[8.27,-3.268]],
  groundNapM: 0.014,
  parts: [
  {
    vertices: [
      [-4.942,5.18,-0.55],
      [7.141,0.413,-0.55],
      [4.932,-5.184,-0.55],
      [-7.157,-0.397,-0.55],
      [3.697,-4.695,-0.55],
      [5.993,0.865,-0.55],
      [5.993,0.865,16.738],
      [-4.942,5.18,16.778],
      [7.141,0.413,14.579],
      [-7.157,-0.397,16.756],
      [3.697,-4.695,16.717],
      [4.932,-5.184,14.391],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,6],
      [6,5,0],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [10,3,4],
      [3,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.933,-5.186],[7.141,0.411]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.4,6.29,0.58],[7.19,9.08,0.58],[9.98,11.88,0.58],[12.78,14.67,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.31,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-89-amsterdam",
  name: "Marnixstraat 89",
  description: "De gevel aan de waterzijde is circa 6,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02633/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
