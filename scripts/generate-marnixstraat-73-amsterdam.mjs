// Marnixstraat 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172788",
  origin: [120586.06,488378.33],
  groundHeight: 43.063,
  groundSamplePoints: [[7.3,-2.874],[6.748,-4.272],[7.852,-1.475],[8.276,-3.259]],
  groundNapM: 0.073,
  parts: [
  {
    vertices: [
      [-4.955,5.17,-0.55],
      [7.147,0.421,-0.55],
      [4.94,-5.173,-0.55],
      [-7.15,-0.428,-0.55],
      [-6.147,2.13,-0.55],
      [6.016,-2.446,-0.55],
      [-4.955,5.17,16.882],
      [-6.147,2.13,17.358],
      [-7.15,-0.428,16.623],
      [7.147,0.421,16.956],
      [4.94,-5.173,16.62],
      [6.016,-2.446,17.405],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.94,-5.175],[7.148,0.419]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.71,0.72],[4.79,6.98,0.58],[7.88,10.07,0.58],[10.97,13.16,0.58],[14.06,16.24,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.88,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-73-amsterdam",
  name: "Marnixstraat 73",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000105/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
