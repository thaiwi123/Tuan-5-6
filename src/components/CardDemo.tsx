import React from "react";
import { Card, CardBody, CardTitle, CardText, Button } from "reactstrap";

export const CardDemo = () => (
  <Card className="card-demo" style={{ width: "18rem" }}>
    <CardBody>
      <CardTitle tag="h5">Reactstrap Card</CardTitle>
      <CardText>
        Demo minh họa cách dùng Reactstrap với SCSS và classnames để style
        component.
      </CardText>
      <Button color="primary">Xem thêm</Button>
    </CardBody>
  </Card>
);
