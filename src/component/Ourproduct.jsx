import React from "react";
import img from "../img/range/dining.jpg";
import Productcart from "./productcart";
const product = [
  {
    img: img,
    discount: "15%",
    name: "Modern Velvet Sofa",
    category: "Sofa",
    newPrice: 25500,
    oldPrice: 30000,
  },
  {
    img: img,
    discount: "10%",
    name: "Ergonomic Office Chair",
    category: "Chair",
    newPrice: 7200,
    oldPrice: 8000,
  },
  {
    img: img,
    discount: "12%",
    name: "Wooden Dining Table",
    category: "Table",
    newPrice: 17600,
    oldPrice: 20000,
  },
  {
    img: img,
    discount: "18%",
    name: "Queen Size Bed Frame",
    category: "Bed",
    newPrice: 24600,
    oldPrice: 30000,
  },
  {
    img: img,
    discount: "20%",
    name: "Bookshelf with Drawers",
    category: "Shelf",
    newPrice: 9600,
    oldPrice: 12000,
  },
  {
    img: img,
    discount: "15%",
    name: "Round Coffee Table",
    category: "Table",
    newPrice: 8500,
    oldPrice: 10000,
  },
  {
    img: img,
    discount: "5%",
    name: "Accent Armchair",
    category: "Chair",
    newPrice: 9500,
    oldPrice: 10000,
  },
  {
    img: img,
    discount: "10%",
    name: "Home Office Desk",
    category: "Desk",
    newPrice: 10800,
    oldPrice: 12000,
  },
  {
    img: img,
    discount: "25%",
    name: "TV Cabinet",
    category: "Cabinet",
    newPrice: 9000,
    oldPrice: 12000,
  },
  {
    img: img,
    discount: "20%",
    name: "Double Bed with Storage",
    category: "Bed",
    newPrice: 24000,
    oldPrice: 30000,
  },
  {
    img: img,
    discount: "10%",
    name: "L-Shaped Sofa",
    category: "Sofa",
    newPrice: 31500,
    oldPrice: 35000,
  },
  {
    img: img,
    discount: "30%",
    name: "Wooden Drawer Chest",
    category: "Drawer",
    newPrice: 7000,
    oldPrice: 10000,
  },
  {
    img: img,
    discount: "15%",
    name: "Metal Shoe Rack",
    category: "Rack",
    newPrice: 4250,
    oldPrice: 5000,
  },
  {
    img: img,
    discount: "12%",
    name: "Dining Chair Set of 2",
    category: "Chair",
    newPrice: 8800,
    oldPrice: 10000,
  },
  {
    img: img,
    discount: "20%",
    name: "Glass Top Center Table",
    category: "Table",
    newPrice: 8000,
    oldPrice: 10000,
  },
  {
    img: img,
    discount: "10%",
    name: "Single Wooden Bed",
    category: "Bed",
    newPrice: 12600,
    oldPrice: 14000,
  },
  {
    img: img,
    discount: "22%",
    name: "Kitchen Storage Cabinet",
    category: "Cabinet",
    newPrice: 10920,
    oldPrice: 14000,
  },
  {
    img: img,
    discount: "18%",
    name: "Classic 3-Seater Sofa",
    category: "Sofa",
    newPrice: 23800,
    oldPrice: 29000,
  },
  {
    img: img,
    discount: "10%",
    name: "Study Desk with Hutch",
    category: "Desk",
    newPrice: 13500,
    oldPrice: 15000,
  },
  {
    img: img,
    discount: "25%",
    name: "Corner Storage Rack",
    category: "Rack",
    newPrice: 6000,
    oldPrice: 8000,
  },
];
const Ourproduct = () => {
  return (
    <div className="max-w-[112.5rem] mt-10 mx-auto   px-6 py-18 bg-[#F5F5F5] '">
 <div className="flex flex-col items-center mb-[3rem]">   
            <h1 className='-mt-15'
     style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 600,
            fontSize: "2.25rem",
            lineHeight: "4.0625rem",
             color: "black",
          }}>
Our Products
    </h1></div>
      <div
        className="grid grid-cols-1  sm:grid-cols-2 
      md:grid-cols-4 gap-9 mt-2 gap-x-9 gap-y-12  shadow-lg"
      >
       
        {product.map((product, index) => (
          <Productcart
            key={index}
            img={product.img}
            discount={product.discount}
            name={product.name}
            category={product.category}
            newPrice={product.newPrice}
            oldPrice={product.oldPrice}
          />
        ))}
      </div>
    </div>
  );
};

export default Ourproduct;
