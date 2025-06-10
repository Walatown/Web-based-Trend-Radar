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
  
    displayInfo() {
      console.log("=== Trend Information ===");
      console.log(`ID         : ${this.id}`);
      console.log(`Name       : ${this.name}`);
      console.log(`Description: ${this.description}`);
      console.log(`Impact     : ${this.impact}`);
      console.log(`Timeframe  : ${this.timeframe}`);
      console.log(`xRatio     : ${this.xRatio}`);
      console.log(`yRatio     : ${this.yRatio}`);
      console.log(`Shape      : ${this.shape}`);
      console.log(`Color      : ${this.color}`);
      console.log(`Size       : ${this.size}`);
      console.log(`Label      : ${this.label}`);
      console.log("==========================");
    }
  }