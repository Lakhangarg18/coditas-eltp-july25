export const applyClass = (obj: any) => {
    let classes = "";
    for(let key in obj) {
        if(obj[key]) classes += key + " ";
    }

    return classes;
}