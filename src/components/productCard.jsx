const ProductCard = ({
  product: { name, price, category = "Not Found" },
  isFeatured,
}) => {
  console.log(isFeatured);
  return (

    <div>
      <h3> Name : {name} </h3>
      <p> Price : {price} </p>
      <p> Category : {category} </p>
    </div>
  );
};

export default ProductCard;
