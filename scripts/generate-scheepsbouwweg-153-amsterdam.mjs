// Scheepsbouwweg 153 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249173",
  origin: [121817.39,491135.12],
  groundHeight: 44.22,
  groundSamplePoints: [[6.365,-1.765],[6.064,-2.85],[6.665,-0.681],[5.353,-1.485]],
  groundNapM: 1.23,
  parts: [
  {
    vertices: [
      [3.452,-3.277,-0.55],
      [-4.654,-1.03,-0.55],
      [-3.444,3.315,-0.55],
      [4.653,1.059,-0.55],
      [-4.654,-1.03,6.89],
      [3.452,-3.277,6.986],
      [4.653,1.059,6.986],
      [-3.444,3.315,6.889],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [6,5,3],
      [0,3,5],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.451,-3.293],[4.653,1.044]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.94,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-153-amsterdam",
  name: "Scheepsbouwweg 153",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01414/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
