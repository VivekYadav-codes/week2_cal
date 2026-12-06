export function computeResult(numStr1, numStr2, op) {
    let x = Number(numStr1);
    let y = Number(numStr2);
    let result;
    
    let msg;
    if(op=='+'){
        result = x+y;
        return String(result);
    }
    else if(op=='-') {
        result=x-y;
        return String(result);
    }
    else if(op=='*') {
        result=x*y;
        return String(result);
    }
    else if(op=='/'){
        if(y==0){
            msg="Cannot divide by 0";
            return msg;
        }
        else {
            result = x/y;
            return String(result)}
    }
    else {
        msg="Invalid operation";
        return msg;
        }
}