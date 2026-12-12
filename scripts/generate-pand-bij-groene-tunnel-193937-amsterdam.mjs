// Pand bij Groene Tunnel (193937) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012193937",
  origin: [128565.52,484884.57],
  groundHeight: 43.525,
  groundSamplePoints: [[-2.501,2.202],[-3.828,0.696],[-1.175,3.708],[-3.289,2.896]],
  groundNapM: 0.535,
  sourceNote: "Watergebouw. Peil en plaatsing volgens het PDOK-wateroppervlak rondom dit pand. Dakhoogte getoetst aan AHN.",
  groundClass: "water",
  heightCheck: {"samples":57,"delta":[0.06,0.08,0.75],"roofFraction":1.0,"measured":6.29,"model":6.24},
  parts: [
  {
    vertices: [
      [-1.171,-4.323,-0.55],
      [-4.142,-1.702,-0.55],
      [1.165,4.323,-0.55],
      [4.136,1.699,-0.55],
      [-4.142,-1.702,5.726],
      [-1.171,-4.323,5.72],
      [4.136,1.699,5.68],
      [1.165,4.323,5.686],
    ],
    faces: [
      [3,1,2],
      [7,2,1],
      [2,7,6],
      [6,7,4],
      [1,4,7],
      [1,5,4],
      [4,5,6],
      [5,0,6],
      [3,6,0],
      [6,3,2],
      [1,3,0],
      [5,1,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.165,4.322],[-4.142,-1.702]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.55,0.72],[3.74,5.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.65,
    sill: false,
    ledge: 3.07,
    top: {"center":4.01,"width":6.95,"peak":8.28,"eave":5.5,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.171,-4.325],[4.136,1.699]],
    margin: 0.64,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.55,0.65],[3.74,5.01,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-groene-tunnel-193937-amsterdam",
  name: "Pand bij Groene Tunnel (193937)",
  description: "De gevel aan de waterzijde is circa 8,03 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_01007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
