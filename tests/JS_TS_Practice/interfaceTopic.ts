interface SquareConfig {
  color?: string;
  width?: number;
}
 
function squareCreation(config: SquareConfig) {
    let newSquare = {color :"White", area: 100};
    if (config.color) {
        newSquare.color= config.color;
    }
    if (config.width) {
        newSquare.area= config.width*config.width;
    }
    return newSquare;
    
}
function main() {
    // squareCreation sq= new squareCreation();
    console.log(squareCreation({width: 5, color: "blue"}));
}
main();