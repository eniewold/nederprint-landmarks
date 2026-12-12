// Wethouder Van Wijckstraat 86 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012104431",
  origin: [128172.08,478626.68],
  groundHeight: 42.115,
  groundSamplePoints: [[0.848,-6.496],[1.748,-6.496],[-0.052,-6.495],[0.847,-7.546]],
  groundNapM: -0.875,
  parts: [
  {
    vertices: [
      [-2.753,4.848,-0.55],
      [2.651,4.848,-0.55],
      [2.648,-5.157,-0.55],
      [-0.951,-5.156,-0.55],
      [-0.951,-4.248,-0.55],
      [-2.754,-4.248,-0.55],
      [-2.575,-4.248,-0.55],
      [2.649,-4.207,-0.55],
      [-0.951,-4.248,2.807],
      [-0.951,-5.156,2.944],
      [2.648,-5.157,2.885],
      [2.651,4.848,8.224],
      [-2.753,4.848,8.23],
      [-0.951,-4.248,8.222],
      [2.649,-4.207,2.741],
      [2.649,-4.207,8.218],
      [-2.575,-4.248,8.223],
      [-2.754,-4.248,8.224],
    ],
    faces: [
      [6,5,0],
      [4,1,7],
      [4,2,3],
      [4,6,0],
      [2,4,7],
      [1,4,0],
      [8,4,3],
      [3,9,8],
      [10,3,2],
      [3,10,9],
      [0,12,11],
      [11,1,0],
      [15,8,14],
      [8,15,13],
      [7,14,2],
      [10,2,14],
      [1,11,14],
      [14,7,1],
      [15,14,11],
      [8,6,4],
      [8,13,16],
      [6,8,16],
      [17,0,5],
      [0,17,12],
      [16,5,6],
      [5,16,17],
      [8,9,10],
      [10,14,8],
      [11,12,13],
      [13,15,11],
      [17,16,12],
      [16,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.755,-4.236],[2.648,-5.146]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.16,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
    top: {"center":2.74,"width":4.4,"peak":8.22,"eave":2.65,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-86-amsterdam",
  name: "Wethouder Van Wijckstraat 86",
  description: "De gevel aan de waterzijde is circa 5,48 m breed met tuitgevel. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00321/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
