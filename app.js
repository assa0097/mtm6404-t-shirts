const root = document.getElementById("root");
const { useState } = React;

function App() {
  const [items, setItems] = useState(tshirts);

  function buy(index) {
    const updated = items.map((item, i) => {
      if (i === index && item.stock > 0) {
        return {
          ...item,
          stock: item.stock - item.quantity
        };
      }
      return item;
    });

    setItems(updated);
  }

  function changeQuantity(index, value) {
    const updated = [...items];
    updated[index].quantity = Number(value);
    setItems(updated);
  }

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "20px",
    padding: "20px"
  };

  const imgStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    marginBottom: "10px"
  };

  return React.createElement(
    "div",
    null,

    React.createElement(
      "h1",
      { style: { textAlign: "center", marginTop: "10px" } },
      "T-Shirts Store"
    ),

    React.createElement(
      "div",
      { style: gridStyle },

      items.map((item, index) =>
        React.createElement(
          "div",
          {
            key: index,
            style: {
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              backgroundColor: "#fff"
            }
          },

          React.createElement("h3", null, item.title),

          React.createElement("img", {
            src: "images/" + item.image,
            style: imgStyle
          }),

          React.createElement("p", null, "$" + item.price),

          item.stock === 0
            ? React.createElement(
                "p",
                { style: { color: "red", fontWeight: "bold" } },
                "Out of Stock"
              )
            : React.createElement(
                "div",
                null,

                React.createElement("p", null, "Stock: " + item.stock),

                React.createElement(
                  "select",
                  {
                    value: item.quantity,
                    onChange: (e) =>
                      changeQuantity(index, e.target.value)
                  },

                  Array.from({ length: item.stock }, (_, i) =>
                    React.createElement(
                      "option",
                      { key: i, value: i + 1 },
                      i + 1
                    )
                  )
                ),

                React.createElement(
                  "button",
                  {
                    onClick: () => buy(index),
                    style: {
                      marginTop: "10px",
                      width: "100%",
                      padding: "8px",
                      cursor: "pointer"
                    }
                  },
                  "Buy"
                )
              )
        )
      )
    )
  );
}

ReactDOM.createRoot(root).render(React.createElement(App));