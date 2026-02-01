
const parserMsg = (input) => {
    list = input.split("");
    var pointer = 0;
    var start = 0;
    var db = [];

    while (pointer < list.length) {
        if (list[pointer] !== '\r') {
            pointer++;
            continue;
        }

        var currentLine = list.slice(start, pointer).join("");
        
        if(currentLine[0] !=='*' && currentLine[0] !=='$'){
            db.push(currentLine);
        }

        pointer = pointer + 2;
        start = pointer;
    }
    return db;
}


module.exports={ parserMsg };