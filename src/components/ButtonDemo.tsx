import React, { useState } from "react";
import { Button } from "reactstrap";
import classNames from "classnames";

export const ButtonDemo: React.FC = () => {
  const [active, setActive] = useState(false);

  return (
    <div>
      <Button
        color={active ? "success" : "secondary"}
        className={classNames("custom-btn", { active })}
        onClick={() => setActive(!active)}
      >
        {active ? "Active ✅" : "Inactive ⚪"}
      </Button>
    </div>
  );
};