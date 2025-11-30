// drawing.js
import fs from 'fs'; 
class GenericElement{
    constructor(name){
        this.name = name; 
        this.attributes = {};
        this.children = []; // store child element in order
    }

    addAttr(name, value){
        this.attributes[name] = value;
    }

    setAttr(name, value){
        this.attributes[name] = value;
    }

    addAttrs(obj){
        Object.keys(obj).map(key => {
            this.addAttr(key, obj[key]);
        });
    }

    removeAttrs(arr){
        arr.map(elem => {
            delete this.attributes[elem];
        });
    }

    addChild(child){
        this.children.push(child); 
    }

    toString(){
        let result = `<${this.name}`;
        Object.keys(this.attributes).map(key =>{
            result += ` ${key}="${this.attributes[key]}"`;
        });

        result += `>`;

        if (this.content) {
            result += this.content;
        }

        this.children.map(elem => {
            result += elem.toString(); // child also calls toString()
        });

        result += `</${this.name}>`;
        return result;
    }

    write(fileName, cb){
        fs.writeFile(fileName, this.toString(), cb);
    }

}

class RootElement extends GenericElement{
    constructor(){
        super("svg"); // calls the parent function constructor
        this.addAttr('xmlns', 'http://www.w3.org/2000/svg');
    };
}

class RectangleElement extends GenericElement{
    constructor(x, y, width, height, fill){
        super("rect"); // calls the parent function constructor
        this.addAttr("x", x); 
        this.addAttr("y", y);
        this.addAttr("width", width);
        this.addAttr("height", height);
        this.addAttr("fill", fill); 
    }
}

class TextElement extends GenericElement{
    constructor(x, y, fontSize, fill, content){
        super("text"); 
        this.addAttr("x", x);
        this.addAttr("y", y);
        this.addAttr("font-size", fontSize);
        this.addAttr("fill", fill); 
        this.content = content; 
    }
}


export { GenericElement, RootElement, RectangleElement, TextElement };

// Testing: 
// create root element with fixed width and height
const root = new RootElement();
root.addAttrs({ width: 800, height: 170, abc: 200, def: 400 });
root.removeAttrs(['abc', 'def', 'non-existent-attribute']);

// create circle, manually adding attributes, then add to root element
const c = new GenericElement('circle');
c.addAttr('r', 75);
c.addAttr('fill', 'yellow');
c.addAttrs({ 'cx': 200, 'cy': 80 });
root.addChild(c);

// create rectangle, add to root svg element
const r = new RectangleElement(0, 0, 200, 100, 'blue');
root.addChild(r);

// create text, add to root svg element
const t = new TextElement(50, 70, 70, 'red', 'wat is a prototype? 😬');
root.addChild(t);

// show string version, starting at root element
console.log(root.toString());

// write string version to file, starting at root element
root.write('test.svg', () => console.log('done writing!'));