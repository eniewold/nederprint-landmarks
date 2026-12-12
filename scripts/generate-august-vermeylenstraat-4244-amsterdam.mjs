// August Vermeylenstraat 42–44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087031",
  origin: [117285.59,487323.16],
  groundHeight: 42.671,
  groundSamplePoints: [[2.126,8.077],[-2.134,-8.07]],
  groundNapM: -0.319,
  parts: [
  {
    vertices: [
      [3.044,-8.029,-0.55],
      [-6.622,-5.478,-0.55],
      [-3.05,8.059,-0.55],
      [6.614,5.509,-0.55],
      [-6.622,-5.478,7.592],
      [3.044,-8.029,7.629],
      [6.614,5.509,7.631],
      [-3.05,8.059,7.594],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-3.051,8.047],[-6.622,-5.49]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.5,0.72],[4.69,6.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.55,
    sill: false,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "august-vermeylenstraat-4244-amsterdam",
  name: "August Vermeylenstraat 42–44",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000891/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
