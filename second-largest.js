// ============================================
//  TASK 1: Find Second Largest Number
//  Without sorting the array
// ============================================

function findSecondLargest(arr) {
  if (!arr || arr.length < 2) {
    console.log("Array must have at least 2 elements.");
    return null;
  }

  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] !== largest) {
      secondLargest = arr[i];
    }
  }

  if (secondLargest === -Infinity) {
    console.log("No second largest found (all elements may be equal).");
    return null;
  }

  console.log(`Array: [${arr}]`);
  console.log(`Second Largest Number: ${secondLargest}`);
  return secondLargest;
}

// ── Run with given array ──────────────────────
const numbers = [23, 45, 67, 89, 12, 90, 44];
findSecondLargest(numbers);
