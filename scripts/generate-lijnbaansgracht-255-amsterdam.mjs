// Lijnbaansgracht 255 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172259",
  origin: [120792.86,486219.39],
  groundHeight: 43.674,
  groundSamplePoints: [[-4.684,-5.065],[-6.362,-3.655],[-3.006,-6.475],[-5.36,-5.868]],
  groundNapM: 0.684,
  parts: [
  {
    vertices: [
      [0.412,7.09,-0.55],
      [7.08,0.997,-0.55],
      [-0.32,-6.711,-0.55],
      [-0.714,-6.345,-0.55],
      [-0.877,-6.507,-0.55],
      [-7.17,-1.216,-0.55],
      [-0.287,5.952,-0.55],
      [-0.493,6.149,-0.55],
      [-3.796,-4.052,-0.55],
      [3.828,3.968,-0.55],
      [0.412,7.09,6.994],
      [-0.493,6.149,6.984],
      [-0.287,5.952,7.354],
      [7.08,0.997,7.454],
      [3.828,3.968,13.016],
      [-7.17,-1.216,7.282],
      [-0.877,-6.507,8.201],
      [-0.714,-6.345,8.194],
      [-3.796,-4.052,13.009],
      [-0.32,-6.711,7.513],
    ],
    faces: [
      [3,4,8],
      [8,5,6],
      [6,7,0],
      [3,1,2],
      [9,8,6],
      [6,0,9],
      [1,3,9],
      [8,9,3],
      [11,0,7],
      [0,11,10],
      [11,7,6],
      [6,12,11],
      [9,14,13],
      [13,1,9],
      [15,6,5],
      [6,15,12],
      [17,4,3],
      [4,17,16],
      [16,8,4],
      [8,16,18],
      [19,3,2],
      [3,19,17],
      [1,13,2],
      [19,2,13],
      [15,5,8],
      [8,18,15],
      [0,10,9],
      [14,9,10],
      [18,16,17],
      [13,14,17],
      [17,19,13],
      [18,17,14],
      [15,18,12],
      [10,11,12],
      [14,12,18],
      [14,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.171,-1.211],[-0.46,-6.851]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.54,0.72],[5.62,7.85,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.49,
    sill: true,
    ledge: 5.06,
    top: {"center":4.38,"width":7.69,"peak":12.74,"eave":8.34,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-255-amsterdam",
  name: "Lijnbaansgracht 255",
  description: "De gevel aan de waterzijde is circa 8,77 m breed met tuitgevel. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01484/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
