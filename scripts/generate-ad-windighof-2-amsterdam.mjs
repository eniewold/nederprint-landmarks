// Ad Windighof 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247694",
  origin: [128551.62,485576.11],
  groundHeight: 43.842,
  groundSamplePoints: [[-5.499,-6.275],[-4.256,-7.363],[-6.741,-5.188],[-6.19,-7.065]],
  groundNapM: 0.852,
  parts: [
  {
    vertices: [
      [-7.094,-3.088,-0.55],
      [2.131,7.43,-0.55],
      [7.096,3.056,-0.55],
      [-2.124,-7.437,-0.55],
      [2.131,7.43,10.528],
      [-7.094,-3.088,10.512],
      [7.096,3.056,10.496],
      [-2.124,-7.437,10.48],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.094,-3.085],[-2.125,-7.434]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.72],[4.46,6.63,0.65],[7.64,9.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.45,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-2-amsterdam",
  name: "Ad Windighof 2",
  description: "De gevel aan de waterzijde is circa 6,6 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000580/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
