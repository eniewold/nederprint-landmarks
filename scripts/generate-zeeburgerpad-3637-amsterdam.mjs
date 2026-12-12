// Zeeburgerpad 36–37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145071",
  origin: [124188.91,486665.8],
  groundHeight: 43.706,
  groundSamplePoints: [[17.321,5.236],[-17.454,4.844]],
  groundNapM: 0.716,
  parts: [
  {
    vertices: [
      [15.979,10.274,-0.55],
      [16.129,-9.892,-0.55],
      [-15.921,-10.261,-0.55],
      [-16.165,9.914,-0.55],
      [-15.921,-10.261,6.244],
      [16.129,-9.892,6.249],
      [-16.165,9.914,6.248],
      [15.979,10.274,6.252],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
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
    line: [[15.919,10.263],[-16.165,9.904]],
    margin: 0.24,
    bays: 11,
    entrance: 5,
    storeys: [[0.53,2.83,0.72],[4.02,5.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.21,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-3637-amsterdam",
  name: "Zeeburgerpad 36–37",
  description: "De gevel aan de waterzijde is circa 32,09 m breed met een uitstekende daklijst. Het model heeft 11 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000205/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
