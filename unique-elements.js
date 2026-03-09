// ============================================
//  TASK 2: Return Unique Elements
//  Elements that appear in only one of the two arrays
// ============================================

function getUniqueElements(arr1, arr2) {
  const combined = [...arr1, ...arr2];
  const uniqueElements = combined.filter((item) => {
    const inArr1 = arr1.includes(item);
    const inArr2 = arr2.includes(item);
    // Keep only items that exist in exactly one array
    return !(inArr1 && inArr2);
  });

  // Remove duplicates from result using Set
  const result = [...new Set(uniqueElements)];

  console.log(`Array 1: [${arr1}]`);
  console.log(`Array 2: [${arr2}]`);
  console.log(`Unique Elements (in only one array): [${result}]`);
  return result;
}

// ── Test examples ─────────────────────────────
getUniqueElements([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
// Expected: [1, 2, 6, 7]

console.log("---");

getUniqueElements(["apple", "banana", "mango"], ["banana", "mango", "grape"]);
// Expected: ['apple', 'grape']
