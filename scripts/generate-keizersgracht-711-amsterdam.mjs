// Keizersgracht 711 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178976",
  origin: [121700.51,486355.8],
  groundHeight: 44.517,
  groundSamplePoints: [[1.248,-4.926],[2.372,-4.573],[0.124,-5.279],[1.563,-5.928]],
  groundNapM: 1.527,
  parts: [
  {
    vertices: [
      [-3.101,3.141,-0.55],
      [1.519,4.138,-0.55],
      [3.093,-2.932,-0.55],
      [-1.403,-4.343,-0.55],
      [2.829,-1.749,-0.55],
      [-1.273,-4.303,-0.55],
      [-2.904,2.273,-0.55],
      [1.917,2.349,-0.55],
      [-3.101,3.141,8.939],
      [-2.904,2.273,9.364],
      [-2.904,2.273,10.302],
      [-1.53,2.071,11.094],
      [-1.273,-4.303,9.409],
      [3.093,-2.932,9.39],
      [1.917,2.349,11.916],
      [1.917,2.349,11.04],
      [1.519,4.138,9.113],
      [2.829,-1.749,11.03],
      [-1.403,-4.343,9.227],
      [1.093,2.038,12.083],
      [0.332,1.093,13.215],
      [0.757,-0.74,13.19],
    ],
    faces: [
      [4,2,5],
      [5,3,6],
      [6,0,1],
      [6,4,5],
      [7,6,1],
      [4,6,7],
      [8,0,6],
      [9,10,8],
      [8,6,9],
      [10,9,11],
      [13,5,2],
      [5,13,12],
      [1,16,7],
      [15,7,16],
      [14,15,16],
      [7,15,17],
      [17,4,7],
      [18,6,3],
      [6,18,9],
      [0,8,1],
      [16,1,8],
      [18,3,5],
      [5,12,18],
      [15,14,19],
      [4,17,13],
      [13,2,4],
      [8,10,11],
      [14,16,19],
      [11,20,19],
      [8,11,16],
      [11,19,16],
      [12,11,9],
      [9,18,12],
      [11,21,20],
      [21,11,12],
      [19,20,21],
      [17,15,19],
      [19,21,17],
      [12,17,21],
      [17,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.404,-4.344],[3.091,-2.932]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.34,3.44,0.72],[4.42,6.34,0.58],[7.24,9.15,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.07,
    sill: true,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-711-amsterdam",
  name: "Keizersgracht 711",
  description: "De gevel aan de waterzijde is circa 4,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
