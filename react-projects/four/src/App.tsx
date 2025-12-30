import Friend from "./components/Friend/Friend";

const App = () => {
  const name = "Sayali";

  return (
    <>
      {/* const html = Friend({ name: "Sayali" }) */}
      <Friend 
        name={name}
        age={25}
        isHungry={false} // 
        husband={undefined} // 
        peace={null} //
        friends={["1", "2", "3"]}
        address={{ city: "Pune" }} //
        eat={() => "nom nom nom"} //
      />

      {/* const html = Friend({ name: "Tejas" }) */}
      <Friend 
        name="Tejas"
        eat={() => "nom nom nom"} //
        age={5}
        address={{ city: "Pune" }}
        friends={["1", "5", "7"]}
        husband={undefined}
        isHungry={false}
        peace={null}
      />
    </>
  )
}

export default App;