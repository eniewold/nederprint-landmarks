// Entrepotdok 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170738",
  origin: [122639.29,486979.9],
  groundHeight: 43.958,
  groundSamplePoints: [[-8.881,-15.376],[-6.255,-16.855],[-11.507,-13.896],[-9.396,-16.291]],
  groundNapM: 0.968,
  parts: [
  {
    vertices: [
      [2.98,17.189,-0.55],
      [13.421,11.16,-0.55],
      [-2.965,-17.147,-0.55],
      [-12.737,-11.524,-0.55],
      [-12.792,-11.62,-0.55],
      [-13.468,-11.231,-0.55],
      [-7.657,-14.448,-0.55],
      [8.697,13.888,-0.55],
      [-12.737,-11.524,3.514],
      [-7.657,-14.448,6.892],
      [-13.468,-11.231,3.064],
      [-12.792,-11.62,3.514],
      [-2.965,-17.147,3.61],
      [2.98,17.189,3.022],
      [13.421,11.16,3.519],
      [8.697,13.888,6.826],
    ],
    faces: [
      [7,2,6],
      [3,4,5],
      [3,0,7],
      [2,7,1],
      [0,3,5],
      [7,6,3],
      [8,3,6],
      [6,9,8],
      [10,5,4],
      [4,11,10],
      [3,8,11],
      [11,4,3],
      [12,6,2],
      [6,12,9],
      [13,0,5],
      [5,10,13],
      [7,15,14],
      [14,1,7],
      [1,14,2],
      [12,2,14],
      [0,13,7],
      [15,7,13],
      [15,9,12],
      [12,14,15],
      [8,9,15],
      [10,11,8],
      [15,13,8],
      [10,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-13.47,-11.241],[-2.967,-17.158]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.29,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.93,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "entrepotdok-7-amsterdam",
  name: "Entrepotdok 7",
  description: "De gevel aan de waterzijde is circa 12,06 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00043/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
