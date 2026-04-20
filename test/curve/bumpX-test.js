var tape = require("tape"),
    shape = require("../../");

require("../pathEqual");

tape("line.curve(curveBumpX)(data) generates the expected path", function(test) {
  var l = shape.line().curve(shape.curveBumpX);
  test.equal(l([]), null);
  test.pathEqual(l([[0, 1]]), "M0,1Z");
  test.pathEqual(l([[0, 1], [2, 3]]), "M0,1C0,2,2,2,2,3");
  test.pathEqual(l([[0, 1], [2, 3], [4, 1]]), "M0,1C0,2,2,2,2,3C2,2,4,2,4,1");
  test.end();
});

tape("area.curve(curveBumpX)(data) generates the expected path", function(test) {
  var a = shape.area().curve(shape.curveBumpX);
  test.equal(a([]), null);
  test.pathEqual(a([[0, 1]]), "M0,1L0,0Z");
  test.pathEqual(a([[0, 1], [2, 3]]), "M0,1C0,2,2,2,2,3L2,0C2,0,0,0,0,0Z");
  test.pathEqual(a([[0, 1], [2, 3], [4, 1]]), "M0,1C0,2,2,2,2,3C2,2,4,2,4,1L4,0C4,0,2,0,2,0C2,0,0,0,0,0Z");
  test.end();
});
