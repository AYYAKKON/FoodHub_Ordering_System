import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* LOGIN CHECK */
const email = localStorage.getItem("loggedInUser");
if (!email) {
  alert("Please login");
  window.location.href = "index.html";
}

/* HOTEL KEY */
const hotel = localStorage.getItem("hotel");

/* HOTEL DISPLAY NAME MAP */
const hotelNames = {
  Udhayam: "The Grant Vista",
  Amsavalli: "The Plaza Hotel"
};

document.getElementById("hotelName").innerText = hotelNames[hotel];

/* FOOD DATA WITH IMAGES */
const foodData = {
  Udhayam: [
    {
      name: "Mutton Biriyani",
      price: 299,
      image: "https://www.cubesnjuliennes.com/wp-content/uploads/2021/03/Best-Mutton-Biryani-Recipe.jpg"
    },
    {
      name: "Chicken Biriyani",
      price: 199,
      image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg"
    },
    {
      name: "Chicken 65",
      price: 150,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfE36sXgx0UurC8aGJP0ACTDrdR7akqoEXTQ&s"
    },
    {
      name: "Chicken Fried Rice",
      price: 130,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHpdM_CfirUq4ukQmiQzQbOSq2UvVuCYp0Mg&s"
    },
    {
      name: "Parotta",
      price: 50,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTt4Cx1xYbydMRYvPsWDhg_9OeNV52CyQovg&s"
    },
    {
      name: "Fish Fry",
      price: 150,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS82PKpjDSZP1ltBnhMYcVPgp1C0s5_kLhwVQ&s"
    },
    {
      name: "Chicken Gravy",
      price: 120,
      image: "https://www.yummytummyaarthi.com/wp-content/uploads/2022/06/chicken-gravy-1-500x375.jpeg"
    },
    {
      name: "Chicken Noodles",
      price: 130,
      image: "https://i.ytimg.com/vi/lumjG47pfOc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBeYBdpYGr0_BZ13VRxTHIDgRHMzQ"
    }
  ],

  Amsavalli: [
    {
      name: "Fresh Juice",
      price: 80,
      image: "https://static.vecteezy.com/system/resources/thumbnails/027/633/634/small/illustration-of-different-fruit-juices-and-smoothies-photo.jpg"
    },
    {
      name: "Burger",
      price: 200,
      image: "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_4:3/tk%2Fphoto%2F2025%2F06-2025%2F2025-06-burger-doneness-guide%2Fburger-doneness-guide-0195"
    },
    {
      name: "Pizza",
      price: 150,
      image: "https://b.zmtcdn.com/data/pictures/chains/4/2800004/ce0341e58cf96f163101b4dff77ed938.jpg?fit=around|960:500&crop=960:500;*,*"
    },
    {
      name: "Pani Puri",
      price: 30,
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Pani_Puri1.JPG/1280px-Pani_Puri1.JPG"
    },
    {
      name: "Gobi Manchurian",
      price: 130,
      image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/gobi-manchurian-cauliflower-manchurian.jpg"
    }
  ]
};

/* RENDER FOOD WITH IMAGE */
foodData[hotel].forEach(food => {
  document.getElementById("foods").innerHTML += `
    <div class="food">
      <img src="${food.image}" alt="${food.name}">
      <h3>${food.name}</h3>
      <p>₹${food.price}</p>
      <button onclick="orderFood('${food.name}', ${food.price})">
        Order
      </button>
    </div>
  `;
});

/* ORDER FOOD */
window.orderFood = async function (name, price) {
  try {
    const userSnap = await getDoc(doc(db, "users", email));

    if (!userSnap.exists()) {
      alert("User not found. Please login again");
      localStorage.removeItem("loggedInUser");
      window.location.href = "index.html";
      return;
    }

    const user = userSnap.data();

    await addDoc(collection(db, "orders"), {
      hotel: hotelNames[hotel],   // save display name
      food: name,
      price: price,
      status: "Pending",
      userId: email,
      userName: user.name,
      createdAt: new Date()
    });

    alert("Your order placed successfully");

  } catch (err) {
    console.error(err);
    alert("Order failed");
  }
};
