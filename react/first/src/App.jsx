import React, { useState } from 'react'
import Container from './component/container'
import TextBtn from './component/textBtn'
import TextInput from './component/textinput'
function App() {
  const [value, setValue] = useState("")
  const [ContainerValue, setContainerValue] = useState(["dsa", "dasd"])
  const handleButtonClick = () => {
    setContainerValue(value);
    const text = ([...ContainerValue, value]);
    setContainerValue(text);
  }
  return (
    <div>
      <div>
        <TextInput text={setValue} />
        <TextBtn onClick={handleButtonClick} />
      </div>
      <Container name={ContainerValue && ContainerValue.map((item) => <li>{item}</li>)} />

    </div>
  );

}

export default App;
