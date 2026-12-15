class vehicle{
  constructor(type,engineType){
    this.type =type;
    this.engineType=engineType
  }

  running(){
    console.log("Vehicle is running");
  }

}

let vh1 = new vehicle("car","v8");
console.log(vh1);

class car extends vehicle{
  constructor(type,engineType,color,brand){
    super(type,engineType);
    this.color=color;
    this.brand=brand;
    // this.type = type;
    // this.engineType=engineType
  }

  running(){
    console.log("car is running");
    
  }

}

let car1 = new car("car","v8","red","buggati");
console.log(car1);
car1.running=function(){
  console.log("yoyoyoy");
  
}
car1.running()