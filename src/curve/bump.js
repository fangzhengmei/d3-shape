function BumpX(context) {
  this._context = context;
}

BumpX.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 =
    this._y0 = this._y1 = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2: this._context.lineTo(this._x1, this._y1); break;
      case 3: {
        this._point = 2;
        this._context.lineTo(this._x1, this._y1);
        break;
      }
    }
    if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x, y) {
    x = +x, y = +y;
    switch (this._point) {
      case 0: {
        this._point = 1;
        if (this._line) this._context.lineTo(x, y);
        else this._context.moveTo(x, y);
        break;
      }
      case 1: this._point = 2; // fall through
      default: {
        var mx = (this._x1 + x) / 2,
            my = (this._y1 + y) / 2;
        // First bezier: from (this._x1, this._y1) to (mx, my), tangent is vertical at start
        this._context.bezierCurveTo(this._x1, my, mx, this._y1, mx, my);
        // Second bezier: from (mx, my) to (x, y), tangent is vertical at end
        this._context.bezierCurveTo(mx, y, x, my, x, y);
        break;
      }
    }
    this._x0 = this._x1, this._x1 = x;
    this._y0 = this._y1, this._y1 = y;
  }
};

function BumpY(context) {
  this._context = context;
}

BumpY.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 =
    this._y0 = this._y1 = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2: this._context.lineTo(this._x1, this._y1); break;
      case 3: {
        this._point = 2;
        this._context.lineTo(this._x1, this._y1);
        break;
      }
    }
    if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x, y) {
    x = +x, y = +y;
    switch (this._point) {
      case 0: {
        this._point = 1;
        if (this._line) this._context.lineTo(x, y);
        else this._context.moveTo(x, y);
        break;
      }
      case 1: this._point = 2; // fall through
      default: {
        var mx = (this._x1 + x) / 2,
            my = (this._y1 + y) / 2;
        // First bezier: from (this._x1, this._y1) to (mx, my), tangent is horizontal at start
        this._context.bezierCurveTo(mx, this._y1, this._x1, my, mx, my);
        // Second bezier: from (mx, my) to (x, y), tangent is horizontal at end
        this._context.bezierCurveTo(x, my, mx, y, x, y);
        break;
      }
    }
    this._x0 = this._x1, this._x1 = x;
    this._y0 = this._y1, this._y1 = y;
  }
};

export function bumpX(context) {
  return new BumpX(context);
}

export function bumpY(context) {
  return new BumpY(context);
}
