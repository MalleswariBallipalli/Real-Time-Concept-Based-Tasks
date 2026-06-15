

function print(message) {
    output.textContent += message + "\n";
}

const signal = "Green";

switch (signal) {
    case "Red":
        console.log("Stop");
        print("Stop");
        break;
    case "Yellow":
        console.log("Get Ready");
        print("Get Ready");
        break;
    case "Green":
        console.log("Go");
        print("Go");
        break;
    default:
        console.log("Invalid Signal");
        print("Invalid Signal");
}



for (let i = 1; i <= 30; i++) {
    print(`Employee ${i} Present`);
}


let balance = 10000;

while (balance > 0) {
    balance -= 500;
    print(`Remaining Balance: ₹${balance}`);
}

print("Withdrawal Process Completed");



const age = 20;
const percentage = 75;
const entranceExamPassed = true;

if (age >= 18) {
    if (percentage >= 70) {
        if (entranceExamPassed) {
            print("Admission Approved");
        } else {
            print("Rejected: Entrance Exam Not Passed");
        }
    } else {
        print("Rejected: Percentage Below 70");
    }
} else {
    print("Rejected: Age Below 18");
}



function foodDelivery(customerName, foodItem, deliveryAddress) {
    print(
        `Order Confirmed: ${foodItem} will be delivered to ${customerName} at ${deliveryAddress}.`
    );
}

foodDelivery("Naveen", "Veg Biryani", "Bangalore");


function calculateSalary() {
    return 50000;
}

function calculateBonus(salary) {
    return salary * 0.10;
}

const baseSalary = calculateSalary();
const bonusAmount = calculateBonus(baseSalary);
const finalSalary = baseSalary + bonusAmount;

print(`Base Salary: ₹${baseSalary}`);
print(`Bonus Amount: ₹${bonusAmount}`);
print(`Final Salary: ₹${finalSalary}`);



function applyDiscount(amount, callback) {
    const discountedAmount = amount - amount * 0.20;
    callback(discountedAmount);
}

function generateInvoice(finalAmount) {
    print("Invoice Generated Successfully");
    print(`Payable Amount: ₹${finalAmount}`);
}

applyDiscount(5000, generateInvoice);


function* offersGenerator() {
    yield "10% OFF";
    yield "20% OFF";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

const offerGenerator = offersGenerator();

print(`Offer 1: ${offerGenerator.next().value}`);
print(`Offer 2: ${offerGenerator.next().value}`);
print(`Offer 3: ${offerGenerator.next().value}`);
print(`Offer 4: ${offerGenerator.next().value}`);



const scienceStudents = ["Amar", "Karunya"];
const commerceStudents = ["Palavi", "Sam"];

const studentDatabase = [
    ...scienceStudents,
    ...commerceStudents
];

print(`Students: ${studentDatabase.join(", ")}`);



function calculateMarks(studentName, ...marks) {
    const totalMarks = marks.reduce(
        (total, mark) => total + mark,
        0
    );

    print(`${studentName} Total Marks: ${totalMarks}`);
}

calculateMarks("Revanth", 80, 75, 90, 85);



const employee = {
    name: "Ram",
    department: "IT",
    salary: 50000,
    experience: 5
};

const {
    name,
    department,
    salary,
    experience
} = employee;

print(`Employee Name: ${name}`);
print(`Department: ${department}`);
print(`Salary: ₹${salary}`);
print(`Experience: ${experience} Years`);



const products = [
    { name: "Laptop", price: 60000, category: "Electronics" },
    { name: "Mouse", price: 500, category: "Accessories" },
    { name: "Phone", price: 25000, category: "Electronics" }
];

const premiumProducts = products.filter(
    product => product.price > 5000
);

premiumProducts.forEach(product => {
    print(`${product.name} | ${product.category} | ₹${product.price}`);
});


const customers = [
    { name: "A", purchase: 20000 },
    { name: "B", purchase: 55000 },
    { name: "C", purchase: 70000 }
];

const premiumCustomer = customers.find(
    customer => customer.purchase > 50000
);

if (premiumCustomer) {
    print(`Premium Customer: ${premiumCustomer.name}`);
} else {
    print("No Premium Customer Found");
}



const expenses = [
    10000,
    15000,
    12000,
    8000
];

const totalExpense = expenses.reduce(
    (total, expense) => total + expense,
    0
);

print(`Total Company Expenses: ₹${totalExpense}`);


const players = [
    { name: "Player1", age: 20 },
    { name: "Player2", age: 25 },
    { name: "Player3", age: 22 }
];

const allAdults = players.every(
    player => player.age >= 18
);

print(`All Players Eligible: ${allAdults}`);


const candidates = [
    { name: "Brahmandham", skills: ["Java"] },
    { name: "Prerana", skills: ["React", "JavaScript"] }
];

const reactDeveloperAvailable = candidates.some(
    candidate => candidate.skills.includes("React")
);

print(`React Developer Available: ${reactDeveloperAvailable}`);


const mobile = "6300105825";

const isValidMobileNumber =
    mobile.length === 10 &&
    (
        mobile.startsWith("6") ||
        mobile.startsWith("7") ||
        mobile.startsWith("8") ||
        mobile.startsWith("9")
    );

print(`Valid Mobile Number: ${isValidMobileNumber}`);


const courseTitle = "Learn JavaScript Complete Course";

const slug = courseTitle
    .toLowerCase()
    .split(" ")
    .join("-");

print(`Slug: ${slug}`);


const employees = [
    { name: "A", salary: 30000 },
    { name: "B", salary: 50000 },
    { name: "C", salary: 40000 }
];

print("Employees Sorted By Salary (Highest To Lowest)");

const highestToLowest = [...employees].sort(
    (a, b) => b.salary - a.salary
);

highestToLowest.forEach(employee => {
    print(`${employee.name} - ₹${employee.salary}`);
});

print("\nEmployees Sorted By Salary (Lowest To Highest)");

const lowestToHighest = [...employees].sort(
    (a, b) => a.salary - b.salary
);

lowestToHighest.forEach(employee => {
    print(`${employee.name} - ₹${employee.salary}`);
});


const movies = [
    "Peddi",
    "Obsession",
    "Dacoit"
];

const bookingIds = movies.map(
    movie => `BOOK-${movie.toUpperCase()}`
);

bookingIds.forEach(bookingId => {
    print(`Booking ID: ${bookingId}`);
});