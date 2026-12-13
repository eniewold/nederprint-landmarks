// Pand 12180908 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180908",
  origin: [122096.26,486374.94],
  groundHeight: 43.524,
  groundSamplePoints: [[2.761,0.465],[3.681,-2.522],[1.84,3.452],[3.764,0.774]],
  groundNapM: 0.534,
  parts: [
  {
    vertices: [
      [-3.243,5.174,-0.55],
      [-0.374,6.043,-0.55],
      [3.307,-5.904,-0.55],
      [1.395,-6.483,-0.55],
      [0.658,-4.093,-0.55],
      [-0.299,-4.382,-0.55],
      [-0.374,6.043,2.37],
      [-3.243,5.174,2.346],
      [-0.299,-4.382,2.315],
      [0.658,-4.093,2.323],
      [1.395,-6.483,2.315],
      [3.307,-5.904,2.331],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180908-amsterdam", "Pand 12180908 (Amsterdam)", "Pand 12180908 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
