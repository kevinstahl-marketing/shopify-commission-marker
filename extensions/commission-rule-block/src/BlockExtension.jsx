import "@shopify/ui-extensions/preact";
import { render } from "preact";
import { useCallback, useEffect, useState } from "preact/hooks";


export default async() => {
  render(<Extension />, document.body);
}

function Extension() {
  const {data} = shopify;
  console.log(data);
  const productId = data?.selected?.[0]?.id;
  console.log(productId);

  return(
    <s-admin-block heading="Dank">
      <s-text-field
        label="Store Name"
        value="Value"
        placeholder = "Placeholder"
      >
        
        
      </s-text-field>
    </s-admin-block>
  );
}