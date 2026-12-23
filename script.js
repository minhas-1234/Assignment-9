// Task 1: Access Employee Information
const company = {
  name: "Tech Solutions",
  employees: {
    emp1: { name: "Ali", role: "Developer", salary: 80000 },
    emp2: { name: "Sara", role: "Designer", salary: 70000 }
  }
};
console.log("Task 1 Ali Role:", company.employees.emp1.role);
console.log("Task 1 Sara Salary:", company.employees.emp2.salary);

// Task 2: Update Object Property
const product = {
  id: 101,
  name: "Headphones",
  price: 3500
};
product.price = 4000;
console.log("Task 2:", product);

// Task 3: Object with Array
const student = {
  name: "Ahmed",
  age: 20,
  subjects: ["Math", "Physics", "Computer"]
};
console.log("Task 3 All Subjects:", student.subjects);
console.log("Task 3 Second Subject:", student.subjects[1]);

// Task 4: Array of Objects
const students = [
  { name: "Ayesha", marks: 85 },
  { name: "Bilal", marks: 78 },
  { name: "Hina", marks: 92 }
];
console.log("Task 4 First Student:", students[0].name);
console.log("Task 4 Last Student Marks:", students[2].marks);

// Task 5: Nested Object
const user = {
  username: "user123",
  profile: {
    email: "user@mail.com",
    address: {
      city: "Karachi",
      zip: "75000"
    }
  }
};
console.log("Task 5 Email:", user.profile.email);
console.log("Task 5 City:", user.profile.address.city);

// Task 6: Modify Nested Object Value
const order = {
  orderId: 555,
  delivery: {
    status: "Pending",
    days: 5
  }
};
order.delivery.status = "Delivered";
console.log("Task 6:", order);

// Task 7: Object with Array of Objects
const cart = {
  items: [
    { name: "Shirt", price: 2000 },
    { name: "Shoes", price: 5000 }
  ]
};
console.log("Task 7 Shoes Price:", cart.items[1].price);
cart.items[0].price = 2200;
console.log("Task 7 Updated Items:", cart.items);

// Task 8: Add New Property
const mobile = {
  brand: "Samsung",
  model: "S21"
};
mobile.price = 120000;
console.log("Task 8:", mobile);

// Task 9: Loop Through Object Properties
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022
};
console.log("Task 9:");
for (let key in car) {
  console.log(key + ": " + car[key]);
}

// Task 10: Mini Real-World Object
const menuItem = {
  name: "Burger",
  price: 450,
  available: true
};
console.log("Task 10 Name:", menuItem.name);
console.log("Task 10 Price:", menuItem.price);
menuItem.available = false;
console.log("Task 10 Updated:", menuItem);