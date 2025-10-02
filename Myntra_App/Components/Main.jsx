import React from "react";

const Clothes = [
  { name: "Men's Work Shirt", image: "data:image/jpeg;base64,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", discount: "15% off" },
  { name: "Women's Safety Jacket", image: "https://thesafetyhands.com/wp-content/uploads/2024/05/high-visibility-safety-jacket-ansi-class.jpg", discount: "10-20% off" },
  { name: "Industrial Overalls", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "25% off" },
  { name: "High-Visibility Vest", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "30% off" },
  { name: "Work Gloves Pack", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "10% off" },
  { name: "Men's Cargo Pants", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "20% off" },
  { name: "Women's Work Shirt", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "15% off" },
  { name: "Safety Helmet", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "5-15% off" },
  { name: "Steel Toe Boots", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "20% off" },
  { name: "Reflective Pants", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "10% off" },
  { name: "Work Hoodie", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "12-18% off" },
  { name: "Insulated Jacket", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "25% off" },
  { name: "Coveralls", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "15% off" },
  { name: "Fire-Resistant Shirt", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "10% off" },
  { name: "Knee Pads", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "8-12% off" },
  { name: "Work Socks Pack", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "5% off" },
  { name: "Men's Hoodie", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "15% off" },
  { name: "Women's Cargo Pants", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "20% off" },
  { name: "Rain Jacket", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "10-15% off" },
  { name: "Thermal Gloves", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "10% off" },
  { name: "Work Cap", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "5% off" },
  { name: "Reflective Jacket", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "20% off" },
  { name: "Insulated Pants", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "18% off" },
  { name: "Wrist Guards", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "8% off" },
  { name: "Tool Belt", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "12% off" },
  { name: "Safety Goggles", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "10% off" },
  { name: "Ear Protection", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "5-10% off" },
  { name: "Work T-Shirt", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "10% off" },
  { name: "Men's Vest", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "15% off" },
  { name: "Women's Hoodie", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "12% off" },
  { name: "Winter Work Jacket", image: "https://images.unsplash.com/photo-1581091012185-8b0d8b2a7baf", discount: "20% off" }
];



function Card({ val }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "10px",
        margin: "10px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={val.image}
        alt={val.name}
        style={{ width: "15vw", height: "12vw", borderRadius: "8px" }}
      />
      <h4 style={{ margin: "10px 0 5px" }}>{val.name}</h4>
      <p style={{ color: "red", fontWeight: "bold" }}>{val.discount}</p>
    </div>
  );
}

export default function main()
{
        return (
    <div id="main" style={{display:"flex", flexWrap:"wrap" , justifyContent:"space-between", paddingLeft:"10vw" , paddingRight:"10vw"}}>
        {Clothes.map((val, index) => (
        <Card key={index} val={val} />
        ))}
    </div>
    );

}