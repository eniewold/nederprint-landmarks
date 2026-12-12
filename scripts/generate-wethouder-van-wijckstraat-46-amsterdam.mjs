// Wethouder Van Wijckstraat 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012139782",
  origin: [128082.4,478620.15],
  groundHeight: 42.185,
  groundSamplePoints: [[-0.2,-7.181],[-1.618,-7.183],[1.218,-7.178],[-0.198,-8.231]],
  groundNapM: -0.805,
  parts: [
  {
    vertices: [
      [-3.039,-5.848,-0.55],
      [-3.021,4.114,-0.55],
      [0.133,4.11,-0.55],
      [0.099,7.447,-0.55],
      [2.629,7.449,-0.55],
      [2.634,-5.836,-0.55],
      [0.131,4.287,-0.55],
      [2.324,7.449,-0.55],
      [-3.021,4.114,5.423],
      [-3.039,-5.848,5.425],
      [0.133,4.11,5.425],
      [2.634,-5.836,5.429],
      [0.131,4.287,5.425],
      [0.131,4.287,2.449],
      [2.629,7.449,5.426],
      [0.099,7.447,2.417],
      [0.587,4.267,5.425],
      [0.587,4.267,2.447],
      [2.275,4.596,5.426],
      [2.275,4.596,2.438],
      [2.324,7.449,2.409],
      [2.324,7.449,5.426],
    ],
    faces: [
      [0,1,2],
      [7,6,3],
      [6,7,4],
      [2,5,0],
      [6,4,2],
      [5,2,4],
      [8,1,0],
      [0,9,8],
      [1,8,2],
      [10,2,8],
      [9,0,5],
      [5,11,9],
      [13,6,2],
      [13,10,12],
      [10,13,2],
      [4,14,5],
      [11,5,14],
      [15,3,6],
      [6,13,15],
      [13,12,16],
      [16,17,13],
      [17,16,18],
      [18,19,17],
      [20,21,14],
      [4,7,20],
      [20,14,4],
      [3,15,20],
      [20,7,3],
      [21,20,19],
      [19,18,21],
      [13,17,15],
      [20,15,19],
      [17,19,15],
      [11,14,18],
      [8,9,10],
      [16,12,10],
      [21,18,14],
      [11,10,9],
      [18,16,11],
      [10,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.039,-5.836],[2.634,-5.825]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.42,0.72],[3.61,4.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.39,
    sill: false,
    ledge: 2.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-46-amsterdam",
  name: "Wethouder Van Wijckstraat 46",
  description: "De gevel aan de waterzijde is circa 5,67 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00339/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
