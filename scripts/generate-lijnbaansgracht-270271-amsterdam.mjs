// Lijnbaansgracht 270–271 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177138",
  origin: [120857.43,486163.54],
  groundHeight: 43.603,
  groundSamplePoints: [[-2.127,-3.158],[-4.724,-1.048],[0.471,-5.269],[-2.789,-3.973]],
  groundNapM: 0.613,
  parts: [
  {
    vertices: [
      [-6.472,2.105,-0.55],
      [-2.452,6.454,-0.55],
      [6.498,-3.736,-0.55],
      [3.92,-6.337,-0.55],
      [4.719,-5.53,-0.55],
      [-5.639,3.005,-0.55],
      [-3.156,5.692,-0.55],
      [5.738,-4.504,-0.55],
      [-2.452,6.454,13.636],
      [-3.156,5.692,15.611],
      [6.498,-3.736,13.448],
      [3.92,-6.337,13.455],
      [4.719,-5.53,15.488],
      [-6.472,2.105,13.347],
      [-5.639,3.005,15.547],
      [5.738,-4.504,15.512],
    ],
    faces: [
      [5,3,0],
      [6,1,2],
      [5,7,4],
      [3,5,4],
      [7,6,2],
      [6,7,5],
      [8,1,6],
      [6,9,8],
      [1,8,10],
      [10,2,1],
      [4,12,11],
      [11,3,4],
      [13,0,3],
      [3,11,13],
      [14,6,5],
      [6,14,9],
      [13,5,0],
      [5,13,14],
      [2,10,7],
      [15,7,10],
      [7,15,12],
      [12,4,7],
      [14,13,11],
      [11,12,14],
      [8,9,10],
      [15,10,9],
      [9,14,15],
      [12,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.471,2.11],[3.92,-6.331]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.93,0.72],[5.01,7.29,0.58],[8.19,10.47,0.58],[11.37,13.65,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.29,
    sill: false,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-270271-amsterdam",
  name: "Lijnbaansgracht 270–271",
  description: "De gevel aan de waterzijde is circa 13,39 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01501/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
