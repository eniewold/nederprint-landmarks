// Zeeburgerpad 51–52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125352",
  origin: [124440.73,486669.51],
  groundHeight: 43.893,
  groundSamplePoints: [[9.38,5.487],[-9.411,5.32]],
  groundNapM: 0.903,
  parts: [
  {
    vertices: [
      [-7.901,-11.081,-0.55],
      [-8.116,7.675,-0.55],
      [-8.116,10.818,-0.55],
      [7.97,10.808,-0.55],
      [8.209,-10.501,-0.55],
      [8.067,2.152,-0.55],
      [-8.053,2.19,-0.55],
      [8.067,2.152,3.505],
      [7.97,10.808,3.32],
      [8.209,-10.501,6.518],
      [8.067,2.152,6.36],
      [-8.116,10.818,3.367],
      [-8.116,7.675,3.434],
      [-8.053,2.19,3.551],
      [-8.053,2.19,6.372],
      [-7.901,-11.081,6.537],
    ],
    faces: [
      [1,2,3],
      [6,4,0],
      [5,1,3],
      [4,6,5],
      [1,5,6],
      [3,8,5],
      [7,5,8],
      [7,10,9],
      [4,5,7],
      [7,9,4],
      [11,2,1],
      [1,12,11],
      [2,11,8],
      [8,3,2],
      [12,1,6],
      [6,13,12],
      [13,14,10],
      [10,7,13],
      [9,0,4],
      [0,9,15],
      [13,6,0],
      [13,15,14],
      [15,13,0],
      [11,12,8],
      [7,8,12],
      [13,7,12],
      [9,10,14],
      [14,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.97,10.799],[-8.115,10.808]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.66,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.3,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-5152-amsterdam",
  name: "Zeeburgerpad 51–52",
  description: "De gevel aan de waterzijde is circa 16,09 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000230/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
