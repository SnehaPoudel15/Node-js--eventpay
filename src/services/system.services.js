const getDateAndTime = () => {
    const dateTime = ` ${new Date().toLocaleDateString() }-${new Date().toLocaleTimeString() }`;
    return dateTime;
}
export default getDateAndTime;