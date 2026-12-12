// Pand bij Westerkanaal (185476) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185476",
  origin: [120831.68,489113.73],
  groundHeight: 44.423,
  groundSamplePoints: [[-3.859,0.446],[-3.52,1.646],[-4.199,-0.755],[-4.87,0.731]],
  groundNapM: 1.433,
  parts: [
  {
    vertices: [
      [-1.881,2.482,-0.55],
      [3.642,0.918,-0.55],
      [3.062,-1.13,-0.55],
      [-3.239,-2.32,-0.55],
      [3.642,0.918,3.475],
      [-1.881,2.482,3.569],
      [3.062,-1.13,3.495],
      [-3.239,-2.32,3.614],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.881,2.479],[-3.24,-2.323]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.89,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 3.53,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-westerkanaal-185476-amsterdam",
  name: "Pand bij Westerkanaal (185476)",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-48-55_00158/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
