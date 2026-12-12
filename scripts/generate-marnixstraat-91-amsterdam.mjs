// Marnixstraat 91 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173332",
  origin: [120566.22,488328.07],
  groundHeight: 43.069,
  groundSamplePoints: [[7.302,-2.896],[6.759,-4.273],[7.846,-1.519],[8.279,-3.281]],
  groundNapM: 0.079,
  parts: [
  {
    vertices: [
      [4.96,-5.154,-0.55],
      [-7.141,-0.35,-0.55],
      [-4.957,5.143,-0.55],
      [7.132,0.356,-0.55],
      [-3.936,4.738,-0.55],
      [5.772,0.894,-0.55],
      [3.559,-4.597,-0.55],
      [-5.73,3.199,-0.55],
      [3.559,-4.597,16.774],
      [4.96,-5.154,14.302],
      [-5.73,3.199,16.602],
      [-5.73,3.199,14.522],
      [-7.141,-0.35,16.661],
      [-4.957,5.143,14.436],
      [7.132,0.356,14.282],
      [5.772,0.894,16.683],
      [-4.297,3.863,16.595],
      [-3.936,4.738,16.58],
    ],
    faces: [
      [5,3,0],
      [7,6,1],
      [4,7,2],
      [6,4,5],
      [6,5,0],
      [4,6,7],
      [9,6,0],
      [6,9,8],
      [11,7,1],
      [11,12,10],
      [12,11,1],
      [13,2,7],
      [7,11,13],
      [3,14,0],
      [9,0,14],
      [5,15,14],
      [14,3,5],
      [12,1,6],
      [6,8,12],
      [10,16,11],
      [2,13,4],
      [17,4,13],
      [4,17,5],
      [15,5,17],
      [8,9,14],
      [14,15,8],
      [16,17,13],
      [13,11,16],
      [12,8,16],
      [16,10,12],
      [15,17,16],
      [15,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.96,-5.155],[7.133,0.354]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,3.55,0.72],[4.07,5.92,0.58],[6.82,8.68,0.58],[9.58,11.44,0.58],[12.34,14.19,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.11,
    sill: true,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-91-amsterdam",
  name: "Marnixstraat 91",
  description: "De gevel aan de waterzijde is circa 5,92 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
