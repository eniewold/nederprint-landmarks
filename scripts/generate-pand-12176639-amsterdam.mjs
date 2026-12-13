// Pand 12176639 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176639",
  origin: [120882.71,488543.47],
  groundHeight: 45.374,
  groundSamplePoints: [[1.513,1.626],[-1.409,4.338],[4.435,-1.086],[2.227,2.396]],
  groundNapM: 2.384,
  parts: [
  {
    vertices: [
      [-6.432,4.79,-0.55],
      [-5.249,6.065,-0.55],
      [6.437,-4.784,-0.55],
      [5.254,-6.058,-0.55],
      [-5.249,6.065,2.29],
      [-6.432,4.79,2.298],
      [6.437,-4.784,2.2],
      [5.254,-6.058,2.207],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12176639-amsterdam", "Pand 12176639 (Amsterdam)", "Pand 12176639 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
