# 🚚 Delivery Route Optimizer

This is a simple React-based application that helps in minimizing the distance traveled by delivery trucks across multiple delivery locations.

---

## 🚀 Features

* Add delivery locations dynamically
* Enter distance for each location
* Delete locations
* Optimize route based on distance
* Displays sorted delivery order
* Clean and simple UI

---

## 🛠 Tech Used

* React JS
* JavaScript (Array sorting)
* Basic CSS

---

## 📂 Project Structure

src/
├── components/
│    ├── LocationForm.js
│    ├── LocationList.js
├── App.js
├── App.css

---

## ⚙️ How to Run

1. Clone the repository

```bash
git clone <your-repo-link>
cd route-optimizer
```

2. Install dependencies

```bash
npm install
```

3. Start the project

```bash
npm start
```

---

## 🧠 Approach Used

The application uses a **greedy approach**:

* Each location has a distance value
* Locations are sorted in ascending order
* Nearest locations are visited first

This helps in reducing unnecessary travel distance.

---

## ⚠️ Limitations

* Does not use advanced algorithms like TSP
* Does not consider traffic or real-world routes
* Works based on provided distance only

---

## 🚀 Future Improvements

* Add map integration (Google Maps)
* Use graph algorithms (Dijkstra / TSP)
* Add priority-based deliveries
* Calculate total distance dynamically

---

## 💡 Conclusion

This project demonstrates a simple and effective way to optimize delivery routes using basic sorting logic. It is suitable for small-scale scenarios and can be extended for real-world applications.
