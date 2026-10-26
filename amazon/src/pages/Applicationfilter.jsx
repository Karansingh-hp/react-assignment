import React, { useEffect, useState } from 'react'

const Applicationfilter = () => {


    const [category, setCategory] = useState("All")
    const [products, setProducts] = useState([])
    const [chooseCategory,setChooseCategory]= useState([])


    const categories = ["All", 'beauty', 'groceries', 'furniture', 'fragrances']


    useEffect(() => {

        fetch('https://dummyjson.com/products')
            .then(res => res.json())
            .then(data => {setChooseCategory(data.products);
                            setProducts(data.products);
            })
            .catch(error => console.log(error))

    }, [])

     useEffect(() => {
    if (category === "All") {
      setChooseCategory(products);
      return;
    }
    setChooseCategory(
      products.filter((product) => product.category === category),
    );
  }, [category]);



    return (
        <div>

      <div style={{ marginBottom: 15 }}>
        {categories.map((c) => (
          <div key={c} style={{ display: "inline" }}>
            <button
              style={{
                margin: 5,
                backgroundColor: "red",
                color: "white",
                padding: 7,
                height:100,
                width:100,
                borderRadius: 30,
              }}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          </div>
        ))}
      </div>
         <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
        }}
      >
        {chooseCategory.map((p) => (
          <div
            key={p.id}
            style={{
              backgroundColor: "lightpink",
              border: "3px solid red",
              padding: 20,
              borderRadius: 20,
            }}
          >
            <img src={p.images[0]} style={{ width: 200, height: 200 }} />
            <h1>{p.title}</h1>
            <p>{p.description}</p>
            <p>Price: {p.price}</p>
            <p>Discount: {p.discountPercentage}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Applicationfilter
