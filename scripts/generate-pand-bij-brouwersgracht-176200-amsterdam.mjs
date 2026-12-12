// Pand bij Brouwersgracht (176200) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176200",
  origin: [121109.05,488167.52],
  groundHeight: 43.922,
  groundSamplePoints: [[-7.265,-7.995],[-8.154,-7.207],[-6.376,-8.783],[-7.961,-8.781]],
  groundNapM: 0.932,
  parts: [
  {
    vertices: [
      [4.595,8.55,-0.55],
      [8.106,5.347,-0.55],
      [-4.59,-8.569,-0.55],
      [-7.651,-5.724,-0.55],
      [-7.728,-5.806,-0.55],
      [-8.146,-5.416,-0.55],
      [2.829,-0.438,-0.55],
      [-0.527,2.933,-0.55],
      [-0.388,-3.963,-0.55],
      [-3.69,-0.532,-0.55],
      [8.106,5.347,7.526],
      [4.595,8.55,7.423],
      [-0.527,2.933,7.434],
      [-8.146,-5.416,13.477],
      [-7.728,-5.806,13.501],
      [-7.651,-5.724,13.519],
      [2.829,-0.438,13.684],
      [2.829,-0.438,7.537],
      [-0.527,2.933,13.542],
      [-3.69,-0.532,14.503],
      [-4.59,-8.569,13.695],
      [-0.388,-3.963,14.662],
    ],
    faces: [
      [8,2,3],
      [3,4,5],
      [6,7,1],
      [7,0,1],
      [3,9,8],
      [9,3,5],
      [7,6,9],
      [8,9,6],
      [0,11,1],
      [10,1,11],
      [11,0,7],
      [7,12,11],
      [13,5,4],
      [4,14,13],
      [3,15,14],
      [14,4,3],
      [12,18,17],
      [16,17,18],
      [12,7,9],
      [12,19,18],
      [19,12,9],
      [1,10,6],
      [17,6,10],
      [13,9,5],
      [9,13,19],
      [8,21,20],
      [20,2,8],
      [15,3,2],
      [2,20,15],
      [17,16,21],
      [8,6,17],
      [17,21,8],
      [11,12,10],
      [17,10,12],
      [16,18,19],
      [19,21,16],
      [15,20,21],
      [13,14,15],
      [21,19,15],
      [13,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.147,-5.409],[-4.591,-8.561]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.71,0.72],[4.79,6.9,0.58],[7.8,9.91,0.58],[10.81,12.92,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.56,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-brouwersgracht-176200-amsterdam",
  name: "Pand bij Brouwersgracht (176200)",
  description: "De gevel aan de waterzijde is circa 4,75 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02105/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
