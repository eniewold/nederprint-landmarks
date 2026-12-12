// Marnixplein 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174814",
  origin: [120382.21,487864.17],
  groundHeight: 44.033,
  groundSamplePoints: [[6.072,-2.4],[5.492,-3.867],[6.652,-0.934],[5.096,-2.014]],
  groundNapM: 1.043,
  parts: [
  {
    vertices: [
      [2.487,-4.262,-0.55],
      [2.446,-4.368,-0.55],
      [-4.998,-1.423,-0.55],
      [-2.676,4.445,-0.55],
      [5.004,1.405,-0.55],
      [2.726,-4.355,-0.55],
      [5.004,1.405,3.93],
      [-2.676,4.445,3.928],
      [2.446,-4.368,3.949],
      [2.487,-4.262,3.949],
      [-4.998,-1.423,3.948],
      [2.726,-4.355,3.949],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [3,7,4],
      [6,4,7],
      [0,9,8],
      [8,1,0],
      [10,2,1],
      [1,8,10],
      [7,3,2],
      [2,10,7],
      [4,6,5],
      [11,5,6],
      [5,9,0],
      [9,5,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.68,-4.451],[5.001,1.416]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.89,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.68,4.455],[-5.001,-1.412]],
    margin: 0.5,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixplein-3-amsterdam",
  name: "Marnixplein 3",
  description: "De gevel aan de waterzijde is circa 6,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000431/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
