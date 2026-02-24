const playerNames = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];

const getUpperNames = (listName) => {
    const newName = listName.map((Name) => {
        return Name.toUpperCase();
    });

    return newName;
};
const result = getUpperNames(playerNames);
console.log(result);