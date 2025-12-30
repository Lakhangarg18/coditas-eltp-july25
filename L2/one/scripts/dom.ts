export const createElement = (
    type: keyof HTMLElementTagNameMap,
    text = "",
    className = ""
) => {
    const element = document.createElement(type);
    element.textContent = text;
    element.className = className;

    return element;
}