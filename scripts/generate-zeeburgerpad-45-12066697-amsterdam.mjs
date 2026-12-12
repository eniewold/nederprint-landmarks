// Zeeburgerpad 45 · pand 066697 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012066697",
  origin: [124347.0,486668.39],
  groundHeight: 43.424,
  groundSamplePoints: [[8.062,5.484],[-8.124,5.532]],
  groundNapM: 0.434,
  courts: 0,
  parts: [
  {
    vertices: [
      [-6.551,-11.152,-0.55],
      [-6.859,9.131,-0.55],
      [-6.849,11.131,-0.55],
      [6.683,11.009,-0.55],
      [6.798,-11.082,-0.55],
      [-6.859,9.131,3.721],
      [-6.551,-11.152,3.817],
      [6.798,-11.082,3.825],
      [-6.849,11.131,3.712],
      [6.683,11.009,3.721],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [6,0,4],
      [4,7,6],
      [8,2,1],
      [1,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.683,11.009],[-6.849,11.131]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.04,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-45-12066697-amsterdam",
  name: "Zeeburgerpad 45 · pand 066697",
  description: "De gevel aan de waterzijde is circa 13,53 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000221/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
