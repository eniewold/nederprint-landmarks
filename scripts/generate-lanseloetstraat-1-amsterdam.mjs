// Lanseloetstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012068777",
  origin: [118415.08,487740.98],
  groundHeight: 43.559,
  groundSamplePoints: [[2.981,-3.951],[5.771,-3.058],[0.191,-4.844],[9.867,-0.581]],
  groundNapM: 0.569,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 18 m².",
  parts: [
  {
    vertices: [
      [-4.786,1.728,-0.55],
      [6.167,5.253,-0.55],
      [6.914,2.93,-0.55],
      [7.658,2.65,-0.55],
      [8.138,1.2,-0.55],
      [7.718,0.518,-0.55],
      [8.148,-0.87,-0.55],
      [-3.011,-4.441,-0.55],
      [-3.346,-3.401,-0.55],
      [-3.901,-3.581,-0.55],
      [-3.346,-3.401,14.962],
      [-3.011,-4.441,14.986],
      [8.148,-0.87,14.925],
      [6.167,5.253,14.784],
      [-4.786,1.728,14.845],
      [6.914,2.93,14.838],
      [7.718,0.518,14.893],
      [8.138,1.2,14.879],
      [7.658,2.65,14.845],
      [-3.901,-3.581,14.965],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [8,6,7],
      [8,9,0],
      [5,2,4],
      [6,8,5],
      [2,8,0],
      [5,8,2],
      [10,8,7],
      [7,11,10],
      [12,7,6],
      [7,12,11],
      [0,14,13],
      [13,1,0],
      [1,13,2],
      [15,2,13],
      [5,16,6],
      [12,6,16],
      [4,17,5],
      [16,5,17],
      [2,15,3],
      [18,3,15],
      [3,18,4],
      [17,4,18],
      [14,0,9],
      [9,19,14],
      [10,9,8],
      [9,10,19],
      [13,14,15],
      [17,18,15],
      [11,12,10],
      [19,10,14],
      [16,17,15],
      [16,10,12],
      [10,15,14],
      [10,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.114,-4.626],[7.784,0.176]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.81,3.09,0.72],[4.28,6.08,0.65],[7.09,8.89,0.65],[9.9,11.7,0.65],[12.71,14.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.86,
    sill: false,
    ledge: 3.33,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "lanseloetstraat-1-amsterdam",
  name: "Lanseloetstraat 1",
  description: "De gevel aan de waterzijde is circa 15,65 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001953/pano_0000_000295/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
