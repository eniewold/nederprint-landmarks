// August Vermeylenstraat 34–36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012116303",
  origin: [117292.73,487350.24],
  groundHeight: 42.613,
  groundSamplePoints: [[-2.131,-8.077],[2.129,8.07]],
  groundNapM: -0.377,
  parts: [
  {
    vertices: [
      [3.046,-8.035,-0.55],
      [-6.618,-5.486,-0.55],
      [-3.048,8.052,-0.55],
      [6.617,5.501,-0.55],
      [-6.618,-5.486,7.619],
      [3.046,-8.035,7.673],
      [6.617,5.501,7.764],
      [-3.048,8.052,7.709],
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
    line: [[-3.048,8.04],[-6.619,-5.497]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.52,0.72],[4.71,6.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.6,
    sill: false,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "august-vermeylenstraat-3436-amsterdam",
  name: "August Vermeylenstraat 34–36",
  description: "De gevel aan de waterzijde is circa 14,0 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000894/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
