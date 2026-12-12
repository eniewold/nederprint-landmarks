// Stettineiland 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  replacementIds: ["0363100012247652","0363100012247673"],
  id: "0363100012247652",
  origin: [120446.46,489698.91],
  groundHeight: 42.744,
  groundSamplePoints: [[5.84,-0.968],[-3.042,-3.52]],
  groundNapM: -0.246,
  parts: [
  {
    vertices: [
      [1.058,7.157,-0.55],
      [4.37,-4.544,-0.55],
      [1.552,-6.901,-0.55],
      [-5.565,1.6,-0.55],
      [-3.768,-0.547,-0.55],
      [1.766,4.656,-0.55],
      [3.159,-0.265,-0.55],
      [-1.09,-3.746,-0.55],
      [1.552,-6.901,9.817],
      [4.37,-4.544,9.883],
      [3.159,-0.265,13.621],
      [1.058,7.157,8.091],
      [-5.565,1.6,8.047],
      [1.766,4.656,7.966],
      [-3.768,-0.547,7.905],
      [-1.09,-3.746,13.573],
      [1.766,4.656,9.404],
      [-3.768,-0.547,9.805],
    ],
    faces: [
      [7,6,1],
      [1,2,7],
      [5,4,3],
      [3,0,5],
      [4,6,7],
      [6,4,5],
      [8,2,1],
      [1,9,8],
      [6,10,9],
      [9,1,6],
      [3,12,0],
      [11,0,12],
      [0,11,13],
      [13,5,0],
      [14,3,4],
      [3,14,12],
      [8,7,2],
      [7,8,15],
      [14,17,16],
      [16,13,14],
      [14,4,7],
      [14,15,17],
      [15,14,7],
      [13,16,10],
      [6,5,13],
      [13,10,6],
      [9,10,15],
      [15,8,9],
      [11,12,13],
      [14,13,12],
      [17,15,10],
      [10,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.552,-6.905],[4.37,-4.547]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.51,0.65],[7.52,9.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.27,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-56-amsterdam",
  name: "Stettineiland 56",
  description: "De gevel aan de waterzijde is circa 3,67 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/06/21/TMX7316010203-000802/pano_0000_001038/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
