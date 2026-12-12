// Nassaukade 946 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012216872",
  origin: [120381.03,486463.09],
  groundHeight: 42.888,
  groundSamplePoints: [[3.1,0.417],[3.36,-1.502],[2.841,2.337]],
  groundNapM: -0.102,
  parts: [
  {
    vertices: [
      [2.282,-3.607,-0.55],
      [-1.231,-4.084,-0.55],
      [-2.294,3.595,-0.55],
      [1.243,4.072,-0.55],
      [-1.231,-4.084,3.618],
      [2.282,-3.607,3.615],
      [1.243,4.072,3.62],
      [-2.294,3.595,3.624],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.282,-3.603],[1.243,4.076]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.94,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.58,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.232,-4.081],[2.282,-3.603]],
    margin: 0.28,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.94,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-946-amsterdam",
  name: "Nassaukade 946",
  description: "De gevel aan de waterzijde is circa 7,75 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000100/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
