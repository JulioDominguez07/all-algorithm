const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

// Binary Search Algorithm Implementation
// Learn more about Binary Search: https://www.khanacademy.org/computing/computer-science/algorithms/binary-search/a/binary-search
function BinarySearch(array, target) {
    let min = 0;
    let max = array.length - 1;
    let guess = Math.floor((max + min) / 2);

    if (array[guess] === target) { return guess; }

    while (min <= max) {
        if (array[guess] < target) {
            min = guess + 1;
        } else if (array[guess] > target) {
            max = guess - 1;
        } else {
            return guess;
        }
        guess = Math.floor((max + min) / 2);
    }

    return -1;
}

console.log(BinarySearch(primes, 67)); // Output: 18
console.log(BinarySearch(primes, 73)); // Output: 20