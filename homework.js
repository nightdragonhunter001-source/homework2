// 1. Load data from array

let cars = [
    {
        id: 1,
        name: "Nissan Silvia S15",
        brand: "Mini GT",
        scale: "1:64",
        color: "White",
        status: "Owned"
    },
    {
        id: 2,
        name: "Nissan Skyline R34",
        brand: "Pop Race",
        scale: "1:64",
        color: "Blue",
        status: "Owned"
    },
    {
        id: 3,
        name: "Porsche 911 GT3 RS",
        brand: "Tarmac Works",
        scale: "1:64",
        color: "Green",
        status: "Pre-order"
    }
];

let editIndex = -1;


// Get input values

function getFormData() {
    return {
        id: Number(document.getElementById("carId").value),
        name: document.getElementById("carName").value.trim(),
        brand: document.getElementById("brand").value,
        scale: document.getElementById("scale").value,
        color: document.getElementById("color").value.trim(),
        status: document.getElementById("status").value
    };
}


// Display data in table (READ)

function displayCars() {

    let table = document.getElementById("carTable");

    table.innerHTML = "";

    cars.forEach((car, index) => {

        table.innerHTML += `
            <tr>
                <td>${car.id}</td>
                <td>${car.name}</td>
                <td>${car.brand}</td>
                <td>${car.scale}</td>
                <td>${car.color}</td>
                <td>${car.status}</td>
                <td>
                    <button class="edit"
                        onclick="editCar(${index})">Edit</button>

                    <button class="delete"
                        onclick="deleteCar(${index})">Delete</button>
                </td>
            </tr>
        `;

    });
}


// Validate input

function validateCar(car) {

    if (!car.id || !car.name || !car.brand ||
        !car.scale || !car.color || !car.status) {

        alert("Please fill in all information!");
        return false;
    }

    return true;
}


// 2. Add new car (CREATE)

function addCar() {

    let car = getFormData();

    if (!validateCar(car)) return;

    if (cars.some(c => c.id === car.id)) {
        alert("Diecast ID already exists!");
        return;
    }

    cars.push(car);

    displayCars();
    clearForm();

    alert("Car added successfully!");
}


// 3. Edit car

function editCar(index) {

    let car = cars[index];

    document.getElementById("carId").value = car.id;
    document.getElementById("carName").value = car.name;
    document.getElementById("brand").value = car.brand;
    document.getElementById("scale").value = car.scale;
    document.getElementById("color").value = car.color;
    document.getElementById("status").value = car.status;

    editIndex = index;
}


// 4. Update car (UPDATE)

function updateCar() {

    if (editIndex === -1) {
        alert("Please select a car to edit first!");
        return;
    }

    let car = getFormData();

    if (!validateCar(car)) return;

    if (cars.some((c, index) =>
        c.id === car.id && index !== editIndex
    )) {
        alert("Diecast ID already exists!");
        return;
    }

    cars[editIndex] = car;

    displayCars();
    clearForm();

    alert("Car updated successfully!");
}


// 5. Delete car (DELETE)

function deleteCar(index) {

    if (confirm("Are you sure you want to delete this car?")) {

        cars.splice(index, 1);

        displayCars();
        clearForm();

        alert("Car deleted successfully!");
    }
}


// Clear input fields

function clearForm() {

    document.getElementById("carId").value = "";
    document.getElementById("carName").value = "";
    document.getElementById("brand").value = "";
    document.getElementById("scale").value = "";
    document.getElementById("color").value = "";
    document.getElementById("status").value = "";

    editIndex = -1;
}


// Show initial data

displayCars();