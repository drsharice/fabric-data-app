import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function API() {
  return (
    <div className="p-4">
      <SwaggerUI url="https://petstore.swagger.io/v2/swagger.json" />
    </div>
  );
}
