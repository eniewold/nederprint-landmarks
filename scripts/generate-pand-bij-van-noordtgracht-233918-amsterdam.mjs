// Pand bij Van Noordtgracht (233918) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012233918",
  origin: [120627.54,489072.74],
  groundHeight: 44.534,
  groundSamplePoints: [[12.198,-2.623],[11.911,-4.204],[12.485,-1.041],[13.231,-2.81]],
  groundNapM: 1.544,
  parts: [
  {
    vertices: [
      [11.662,0.737,-0.55],
      [10.296,-5.541,-0.55],
      [-11.618,-0.758,-0.55],
      [-11.582,-0.593,-0.55],
      [-10.315,5.386,-0.55],
      [-10.266,5.376,-0.55],
      [-10.231,5.535,-0.55],
      [-10.266,5.376,7.499],
      [-10.315,5.386,7.499],
      [-11.582,-0.593,7.65],
      [10.296,-5.541,7.668],
      [11.662,0.737,7.509],
      [-11.618,-0.758,7.654],
      [-10.231,5.535,7.495],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,0],
      [5,1,3],
      [1,5,0],
      [4,8,7],
      [7,5,4],
      [8,4,3],
      [3,9,8],
      [0,11,1],
      [10,1,11],
      [9,3,2],
      [2,12,9],
      [12,2,1],
      [1,10,12],
      [6,13,0],
      [11,0,13],
      [13,6,5],
      [5,7,13],
      [10,11,7],
      [9,12,10],
      [7,8,9],
      [13,7,11],
      [7,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.662,0.733],[-10.281,5.542]],
    margin: 0.24,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,3.46,0.72],[4.65,6.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.47,
    sill: false,
    ledge: 3.98,
  },
  {
    line: [[10.296,-5.545],[11.662,0.733]],
    margin: 0.51,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.47,0.65],[4.66,6.86,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-van-noordtgracht-233918-amsterdam",
  name: "Pand bij Van Noordtgracht (233918)",
  description: "De gevel aan de waterzijde is circa 22,46 m breed met een uitstekende daklijst. Het model heeft 8 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/03/07/TMX7316010203-000198/pano_0000_000104/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
