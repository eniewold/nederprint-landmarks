// Pand 12177529 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012177529",
  origin: [121000.82,487760.17],
  groundHeight: 43.898,
  groundSamplePoints: [[-1.078,-1.992],[0.48,-2.852],[-2.635,-1.132],[-1.585,-2.911]],
  groundNapM: 0.908,
  parts: [
  {
    vertices: [
      [2.69,-2.522,-0.55],
      [-1.268,-0.337,-0.55],
      [-0.291,1.215,-0.55],
      [3.571,-0.995,-0.55],
      [-0.291,1.215,2.047],
      [-1.268,-0.337,1.349],
      [3.571,-0.995,2.182],
      [2.69,-2.522,2.082],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,2,1],
      [2,5,4],
      [2,4,3],
      [6,3,4],
      [3,6,7],
      [7,0,3],
      [5,1,0],
      [0,7,5],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12177529-amsterdam", "Pand 12177529 (Amsterdam)", "Pand 12177529 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
