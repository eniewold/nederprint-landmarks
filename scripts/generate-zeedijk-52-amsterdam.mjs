// Zeedijk 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182712",
  origin: [121877.91,487564.37],
  groundHeight: 43.516,
  groundSamplePoints: [[-1.657,4.874],[-4.622,-2.023]],
  groundNapM: 0.526,
  parts: [
  {
    vertices: [
      [-7.181,0.642,-0.55],
      [-5.262,4.992,-0.55],
      [6.973,-0.407,-0.55],
      [5.309,-5.097,-0.55],
      [-5.262,4.992,15.749],
      [-7.181,0.642,15.871],
      [6.973,-0.407,15.799],
      [5.309,-5.097,15.928],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.261,4.989],[-7.181,0.639]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.42,0.72],[4.5,6.48,0.58],[7.38,9.35,0.58],[10.25,12.22,0.58],[13.12,15.1,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.74,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-52-amsterdam",
  name: "Zeedijk 52",
  description: "De gevel aan de waterzijde is circa 4,75 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000376/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
