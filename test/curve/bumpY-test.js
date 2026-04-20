var tape = require("tape"),
    shape = require("../../");

require("../pathEqual");

tape("line.curve(curveBumpY)(data) generates the expected path", function(test) {
  var l = shape.line().curve(shape.curveBumpY);
  test.equal(l([]), null);
  test.pathEqual(l([[0, 1]]), "M0,1Z");
  test.pathEqual(l([[0, 1], [2, 3]]), "M0,1C1,1,1,3,2,3");
  test.pathEqual(l([[0, 1], [2, 3], [4, 5]]), "M0,1C1,1,1,3,2,3C3,3,3,5,4,5");
  test.pathEqual(l([[0, 1], [2, 3], [4, 5], [6, 1]]), "M0,1C1,1,1,3,2,3C3,3,3,5,4,5C5,5,5,1,6,1");
  test.end();
});

tape("line.curve(curveBumpY)(data) handles horizontal segments", function(test) {
  var l = shape.line().curve(shape.curveBumpY);
  test.pathEqual(l([[0, 0], [2, 0]]), "M0,0C1,0,1,0,2,0");
  test.pathEqual(l([[0, 1], [2, 1], [4, 1]]), "M0,1C1,1,1,1,2,1C3,1,3,1,4,1");
  test.end();
});

tape("area.curve(curveBumpY)(data) generates the expected path", function(test) {
  var a = shape.area().curve(shape.curveBumpY);
  test.equal(a([]), null);
  test.pathEqual(a([[0, 1]]), "M0,1L0,0Z");
  test.pathEqual(a([[0, 1], [2, 3]]), "M0,1C1,1,1,3,2,3L2,0C1,0,1,0,0,0Z");
  test.pathEqual(a([[0, 1], [2, 3], [4, 5]]), "M0,1C1,1,1,3,2,3C3,3,3,5,4,5L4,0C3,0,3,0,2,0C1,0,1,0,0,0Z");
  test.end();
});
