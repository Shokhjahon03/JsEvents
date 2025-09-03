import React, { useMemo } from "react";

const MemoriseComponent = React.memo((props) => {
  const memosevalue = useMemo(() => {
    return console.log("salom");
  }, [props]);
  console.log(memosevalue);

  return (
    <div>
      <h1>salom</h1>
    </div>
  );
});

export default MemoriseComponent;
