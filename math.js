function Square(num) {
    return (num * num);
}

//DEPRACATED 
function Distance(x1, x2, y1, y2) {
    //basic algebraic distance formula 
    return Math.sqrt(Square(x2 - x1) + Square(y2 - y1));
}

function forceAttraction(pos, target, strength) {
    //gets X and Y distances
    const dx = target.x - pos.x
    const dy = target.y - pos.y

    //a better Distance(), sqrt is aprrently super slow and inefficent
    const length = Math.hypot(dx, dy) || 1
    
    return {
        x: (dx / length) * strength,
        y: (dy / length) * strength
    }
}

