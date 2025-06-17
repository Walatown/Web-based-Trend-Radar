export class Trend {
    constructor({
      Id,
      Name,
      Description,
      Impact,
      Timeframe,
      xRatio,
      yRatio,
      Shape,
      Color,
      Size,
      Label
    }) {
      this.id = Id;
      this.name = Name;
      this.description = Description;
      this.impact = Impact;
      this.timeframe = Timeframe;
      this.xRatio = xRatio;
      this.yRatio = yRatio;
      this.shape = Shape;
      this.color = Color;
      this.size = Size;
      this.label = Label;
    }
  }