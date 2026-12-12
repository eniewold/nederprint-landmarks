// Scheepsbouwweg 149 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249171",
  origin: [121814.98,491126.44],
  groundHeight: 44.215,
  groundSamplePoints: [[6.37,-1.763],[6.07,-2.847],[6.671,-0.68],[5.359,-1.483]],
  groundNapM: 1.225,
  parts: [
  {
    vertices: [
      [3.457,-3.275,-0.55],
      [-4.659,-1.025,-0.55],
      [-3.45,3.318,-0.55],
      [4.659,1.061,-0.55],
      [-4.659,-1.025,6.63],
      [3.457,-3.275,6.84],
      [4.659,1.061,6.976],
      [-3.45,3.318,6.766],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.457,-3.29],[4.658,1.045]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.14,0.72],[4.33,6.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.82,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-149-amsterdam",
  name: "Scheepsbouwweg 149",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00394/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
