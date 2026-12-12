// Zeedijk 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171645",
  origin: [121874.15,487554.88],
  groundHeight: 43.411,
  groundSamplePoints: [[-1.624,5.356],[-5.048,-1.827]],
  groundNapM: 0.421,
  parts: [
  {
    vertices: [
      [-7.381,1.102,-0.55],
      [-5.352,5.653,-0.55],
      [7.218,-0.388,-0.55],
      [4.674,-5.937,-0.55],
      [2.8,1.736,-0.55],
      [6.096,-2.836,-0.55],
      [-6.226,3.692,-0.55],
      [-3.707,4.862,-0.55],
      [-6.226,3.692,18.649],
      [-7.381,1.102,14.27],
      [-5.352,5.653,15.288],
      [2.8,1.736,17.331],
      [2.8,1.736,14.984],
      [-3.707,4.862,15.227],
      [-3.707,4.862,17.585],
      [1.444,0.654,17.458],
      [1.444,0.654,17.694],
      [4.674,-5.937,13.766],
      [6.096,-2.836,19.04],
      [7.218,-0.388,14.819],
    ],
    faces: [
      [4,2,5],
      [4,3,0],
      [6,1,7],
      [3,4,5],
      [7,0,6],
      [0,7,4],
      [9,6,0],
      [6,9,8],
      [10,1,6],
      [6,8,10],
      [13,14,11],
      [4,7,12],
      [13,11,12],
      [13,12,7],
      [14,13,15],
      [15,16,14],
      [11,15,12],
      [15,11,16],
      [17,0,3],
      [0,17,9],
      [1,10,13],
      [13,7,1],
      [5,18,17],
      [17,3,5],
      [2,19,5],
      [18,5,19],
      [4,12,19],
      [19,2,4],
      [11,14,16],
      [17,8,9],
      [8,17,18],
      [13,10,8],
      [19,12,18],
      [15,13,8],
      [15,18,12],
      [15,8,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.351,5.649],[-7.381,1.099]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.29,0.72],[3.94,5.94,0.65],[7.44,9.44,0.65],[10.49,12.49,0.65],[13.5,15.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.85,
    sill: false,
    ledge: 3.53,
    top: {"center":2.49,"width":3.9,"peak":18.39,"eave":15.7,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-56-amsterdam",
  name: "Zeedijk 56",
  description: "De gevel aan de waterzijde is circa 4,98 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000297/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
