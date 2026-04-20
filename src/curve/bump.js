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
    this._x = this._y = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x, y) {
    x = +x, y = +y;
    switch (this._point) {
      case 0: this._point = 1; this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y); break;
      case 1: this._point = 2; // proceed
      default: {
        var ym = (this._y + y) / 2;
        this._context.bezierCurveTo(this._x, ym, x, ym, x, y);
        break;
      }
    }
    this._x = x, this._y = y;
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
    this._x = this._y = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    if (this._line || (this._line !== 0 && this._point === 1)) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x, y) {
    x = +x, y = +y;
    switch (this._point) {
      case 0: this._point = 1; this._line ? this._context.lineTo(x, y) : this._context.moveTo(x, y); break;
      case 1: this._point = 2; // proceed
      default: {
        var xm = (this._x + x) / 2;
        this._context.bezierCurveTo(xm, this._y, xm, y, x, y);
        break;
      }
    }
    this._x = x, this._y = y;
  }
};

export function bumpX(context) {
  return new BumpX(context);
}

export function bumpY(context) {
  return new BumpY(context);
}
