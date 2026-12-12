// Centrale Groothandelsmarkt 169 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012203142",
  origin: [119367.1,487958.65],
  groundHeight: 43.524,
  groundSamplePoints: [[-6.202,-6.994],[-11.064,-2.681],[-1.341,-11.308],[-6.899,-7.78]],
  groundNapM: 0.534,
  parts: [
  {
    vertices: [
      [-4.412,14.611,-0.55],
      [15.035,-2.644,-0.55],
      [4.416,-14.612,-0.55],
      [-15.03,2.644,-0.55],
      [4.416,-14.612,10.01],
      [15.035,-2.644,9.781],
      [-15.03,2.644,10.031],
      [-4.412,14.611,9.802],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-15.03,2.643],[4.417,-14.612]],
    margin: 0.24,
    bays: 12,
    entrance: 0,
    storeys: [[0.53,3.11,0.72],[4.3,6.31,0.65],[7.32,9.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.97,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "centrale-groothandelsmarkt-169-amsterdam",
  name: "Centrale Groothandelsmarkt 169",
  description: "De gevel aan de waterzijde is circa 26,0 m breed met een uitstekende daklijst. Het model heeft 12 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001952/pano_0000_000276/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
