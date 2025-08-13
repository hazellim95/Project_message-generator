// store message components in arrays
array1 = ['the best diver', 'the funniest person', 'the richest person', 'the most adventurous person', 'very rich', 'very beautiful', 'the fastest runner']
array2 = ['Singapore', 'Mexico', 'your family', 'the USA', 'the world', 'China', 'Korea']
array3 = [':)', ':|', ':-)', ':D', '>:)', ':(', ':]']

// variables to store components
let comp1 = ''
let comp2 = ''
let comp3 = ''

// function to randomly choose an index
const getRandInt = max => {
    return Math.floor(Math.random() * max)
}

// randomly choose each component
let randInt1 = getRandInt(array1.length)
let randInt2 = getRandInt(array2.length)
let randInt3 = getRandInt(array3.length)

comp1 = array1[randInt1]
comp2 = array2[randInt2]
comp3 = array3[randInt3]

console.log(`You are ${comp1} in ${comp2} ! ${comp3}`)