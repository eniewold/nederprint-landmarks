// Haringvlietstraat 36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012094857",
  origin: [120854.96,484207.77],
  groundHeight: 44.459,
  groundSamplePoints: [[-7.099,0.5],[-7.327,-1.86],[-6.872,2.86],[-8.144,0.601]],
  groundNapM: 1.469,
  parts: [
  {
    vertices: [
      [-5.025,5.07,-0.55],
      [6.166,4.064,-0.55],
      [5.295,-5.385,-0.55],
      [4.793,-5.338,-0.55],
      [4.824,-5.02,-0.55],
      [-2.327,-4.372,-0.55],
      [-5.713,-4.066,-0.55],
      [-5.745,-4.385,-0.55],
      [-5.972,-4.366,-0.55],
      [-5.745,-4.385,9.018],
      [-5.713,-4.066,9.014],
      [6.166,4.064,8.894],
      [-5.025,5.07,8.907],
      [-5.972,-4.366,9.018],
      [-2.327,-4.372,9.01],
      [4.824,-5.02,9.002],
      [4.793,-5.338,9.006],
      [5.295,-5.385,9.005],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [6,7,8],
      [5,1,4],
      [6,8,0],
      [1,5,0],
      [5,6,0],
      [6,10,7],
      [9,7,10],
      [0,12,11],
      [11,1,0],
      [13,8,7],
      [7,9,13],
      [15,5,4],
      [5,15,14],
      [15,4,3],
      [3,16,15],
      [17,3,2],
      [3,17,16],
      [1,11,2],
      [17,2,11],
      [14,6,5],
      [6,14,10],
      [12,0,8],
      [8,13,12],
      [17,11,15],
      [15,16,17],
      [13,9,10],
      [15,11,14],
      [12,13,10],
      [12,14,11],
      [12,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.3,5.09],[-6.211,-4.35]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.59,0.65],[6.6,8.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.88,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "haringvlietstraat-36-amsterdam",
  name: "Haringvlietstraat 36",
  description: "De gevel aan de waterzijde is circa 9,48 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
