export const createElement = (type, text = "", className = "") => {
    const element = document.createElement(type);
    element.textContent = text;
    element.className = className;
    return element;
};
