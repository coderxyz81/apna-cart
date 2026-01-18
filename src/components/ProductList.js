import React from 'react';
import Product from './Product';

export default function ProductList(props) {
  return (
    <>
      {props.product.map((item, i) => (
        <Product product={item} key={i} />
      ))}
    </>
  );
}
