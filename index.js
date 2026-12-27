require("dotenv").config()
const mongoose = require("mongoose")
const Car = require("./models/car.model")

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/carDB"

const mustang = {
    brand: "Ford",
    model: "Mustang",
    year: 2019,
    bodyStyle: "Convertible",
    fuelType: "Gasoline",
    transmission: "Automatic",
    engine: "5.0L V8",
    mileage: 25000,
    color: "Red",
    price: 3500000,
    condition: "Used",
    description: "Exciting Ford Mustang convertible with powerful V8 engine.",
    photos: [
        "https://example.com/mustang-photo1.jpg",
        "https://example.com/mustang-photo2.jpg",
        "https://example.com/mustang-photo3.jpg",
    ],
}

const civic = {
    brand: "Honda",
    model: "Civic",
    year: 2018,
    bodyStyle: "Coupe",
    fuelType: "Gasoline",
    transmission: "Manual",
    engine: "1.5L Turbocharged Inline-4",
    mileage: 40000,
    color: "Black",
    price: 1800000,
    condition: "Used",
    description: "Sporty Civic coupe with low mileage and manual transmission.",
    photos: [
        "https://example.com/civic-photo1.jpg",
        "https://example.com/civic-photo2.jpg",
        "https://example.com/civic-photo3.jpg",
    ],
}

// 1 and 2. Create a car
async function createCar(carData) {
    const car = await Car.create(carData)
    console.log("Car created:", car)
}

// 3. Read all cars
async function readAllCars() {
    console.log("All cars:", await Car.find())
}

// 4. Read cars by brand
async function readCarsByBrand(brand) {
    console.log(`${brand} cars:`, await Car.find({ brand }))
}

// 5. Read cars by color
async function readCarsByColor(color) {
    console.log(`${color} cars:`, await Car.find({ color }))
}

// 6. Update the price of a car by model
async function updateCarPriceByModel(model, price) {
    const car = await Car.findOneAndUpdate({ model }, { price }, { returnDocument: "after", runValidators: true })
    console.log("Car with updated price:", car)
}

// 7. Update the condition of a car by model
async function updateCarConditionByModel(model, condition) {
    const car = await Car.findOneAndUpdate({ model }, { condition }, { returnDocument: "after", runValidators: true })
    console.log("Car with updated condition:", car)
}

// 8. Delete a car by ID
async function deleteCarById(carId) {
    const car = await Car.findByIdAndDelete(carId)
    console.log("Deleted by ID:", car)
}

// 9. Delete a car by body style
async function deleteCarByBodyStyle(bodyStyle) {
    const car = await Car.findOneAndDelete({ bodyStyle })
    console.log("Deleted by body style:", car)
}

async function runCarQueries() {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })

    await createCar(mustang)
    await createCar(civic)
    await readAllCars()
    await readCarsByBrand("Ford")
    await readCarsByColor("Black")
    await updateCarPriceByModel("Corolla", 2300000)
    await updateCarConditionByModel("Model S", "Used")

    const tesla = await Car.findOne({ brand: "Tesla" })
    if (tesla) {
        await deleteCarById(tesla._id)
    } else {
        console.log("Tesla not found")
    }

    await deleteCarByBodyStyle("Coupe")
}

runCarQueries()
    .catch((error) => {
        console.error("Error running car queries:", error)
    })
    .finally(async () => {
        await mongoose.connection.close()
    })
