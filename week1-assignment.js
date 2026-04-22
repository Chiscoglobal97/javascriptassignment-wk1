//declaring variable
let name = "Gideon";
   const age = 25;
   let isStudent = true; // Observation: 'isStudent' is a Boolean primitive type. 
// It is declared with 'let' so it can be toggled to 'false' if the student's status changes.

//reassigning name` to a number and `age` to a string.
name = "2" // it worked because 'let' is mutable(changeable)
age = "twenty-Five" // this threw error because 'const' is immutable(unchangeable)



// ARITHMETIC OPERATORS:


// 1. Addition (+)
let add = 15 + 10;
// Prediction: 25 (Standard addition of two numbers)
console.log("Arithmetic 1:", add);

// 2. Subtraction (-)
let sub = 50 - 22;
// Prediction: 28 (Standard subtraction)
console.log("Arithmetic 2:", sub);

// 3. Multiplication (*)
let mult = 6 * 7;
// Prediction: 42 (Standard multiplication)
console.log("Arithmetic 3:", mult);

// 4. Division (/)
let div = 20 / 4;
// Prediction: 5 (Standard division)
console.log("Arithmetic 4:", div);

// 5. Modulo (%)
let mod = 17 % 5;
// Prediction: 2 (5 goes into 17 three times, leaving a remainder of 2)
console.log("Arithmetic 5:", mod);

// 6. Exponentiation (**)
let exp = 2 ** 3;
// Prediction: 8 (Two raised to the power of three: 2 * 2 * 2)
console.log("Arithmetic 6:", exp);



// COMPARISON OPERATORS:


// 1. Loose Equality (==)
let looseEqual = (5 == "5");
// Prediction: true (Checks value only, ignores data type)
console.log("Comparison 1:", looseEqual);

// 2. Strict Equality (===)
let strictEqual = (5 === "5");
// Prediction: false (Checks both value AND data type; Number is not String)
console.log("Comparison 2:", strictEqual);

// 3. Loose Inequality (!=)
let looseNotEqual = (10 != "10");
// Prediction: false (They are considered equal in value, so 'not equal' is false)
console.log("Comparison 3:", looseNotEqual);

// 4. Strict Inequality (!==)
let strictNotEqual = (10 !== "10");
// Prediction: true (They are different types, so they are strictly not equal)
console.log("Comparison 4:", strictNotEqual);

// 5. Greater Than (>)
let greaterThan = 100 > 50;
// Prediction: true (100 is numerically greater than 50)
console.log("Comparison 5:", greaterThan);

// 6. Less Than or Equal To (<=)
let lessThanEqual = 15 <= 10;
// Prediction: false (15 is neither less than nor equal to 10)
console.log("Comparison 6:", lessThanEqual);



// LOGICAL OPERATORS:


// 1. Logical AND (&&) - Both True
let andBothTrue = (true && true);
// Prediction: true (Both conditions are met)
console.log("Logical 1:", andBothTrue);

// 2. Logical AND (&&) - One False
let andOneFalse = (true && false);
// Prediction: false (Both must be true for the result to be true)
console.log("Logical 2:", andOneFalse);

// 3. Logical OR (||) - One True
let orOneTrue = (true || false);
// Prediction: true (Only one side needs to be true)
console.log("Logical 3:", orOneTrue);

// 4. Logical OR (||) - Both False
let orBothFalse = (false || false);
// Prediction: false (Neither side is true)
console.log("Logical 4:", orBothFalse);

// 5. Logical NOT (!) - Simple
let notTrue = !true;
// Prediction: false (Inverts true to false)
console.log("Logical 5:", notTrue);

// 6. Logical NOT (!) - Combined with expression
let notExpression = !(10 < 5);
// Prediction: true (10 < 5 is false; the ! flips false to true)
console.log("Logical 6:", notExpression);



// SECTION 3: TYPE COERCION


/**
 * TASK 1: Concatenating a number and a string
 * Here, we use the '+' operator with two different data types.
 */
let myNumber = 42;
let myString = " is the answer";
let concatenationResult = myNumber + myString;

// Result: "42 is the answer"
// Explanation: In JavaScript, when the + operator is used and at least one 
// operand is a string, JavaScript performs "Implicit Coercion." 
// It converts the number (42) into a string ("42") and joins them together.
console.log("Concatenation Result:", concatenationResult);


/**
 * TASK 2: Using the '==' operator to compare a number and a string
 * The loose equality operator (==) is famous for coercion.
 */
let numericValue = 500;
let stringValue = "500";
let comparisonResult = (numericValue == stringValue);

// Result: true
// Explanation: The double equals (==) operator checks for value equality 
// but ignores the data type. To make the comparison possible, JavaScript 
// coerces the string "500" into the number 500. Since 500 is equal to 500, 
// the result is true.
console.log("Loose Equality Result:", comparisonResult);

/**
 * BONUS OBSERVATION:
 * If we used the strict equality operator (===), the result would be 'false' 
 * because (===) does NOT perform type coercion and notices that a Number 
 * is not a String.
 1