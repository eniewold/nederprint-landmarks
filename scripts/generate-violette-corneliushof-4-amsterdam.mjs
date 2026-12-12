// Violette Corneliushof 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248117",
  origin: [128774.44,485383.45],
  groundHeight: 44.612,
  groundSamplePoints: [[-5.457,0.904],[1.665,-5.203]],
  groundNapM: 1.622,
  parts: [
  {
    vertices: [
      [-6.347,-2.153,-0.55],
      [1.265,6.493,-0.55],
      [6.303,2.068,-0.55],
      [0.873,-4.1,-0.55],
      [-1.229,-6.437,-0.55],
      [1.265,6.493,9.117],
      [-6.347,-2.153,9.044],
      [-1.229,-6.437,8.907],
      [0.873,-4.1,8.927],
      [6.303,2.068,8.979],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [6,1,0],
      [1,6,5],
      [7,0,4],
      [0,7,6],
      [3,8,7],
      [7,4,3],
      [1,5,9],
      [9,2,1],
      [2,9,8],
      [8,3,2],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.347,-2.15],[-1.229,-6.434]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.59,0.65],[6.6,8.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.89,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "violette-corneliushof-4-amsterdam",
  name: "Violette Corneliushof 4",
  description: "De gevel aan de waterzijde is circa 6,67 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000610/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
