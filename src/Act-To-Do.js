import Header from "./components/Header";
import Card from "./components/Card";
import ToDoFormContainer from "./components/ToDoContainer"

function App() {
  return (
    <div className="bg-black p-16">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        {/* Header */}
        <Header />

        {/* Card */}
        <div className="flex justify-between gap-7 py-2 flex-wrap">
          <Card bgColor={"#8B5CF6"} title={"23"} subtitle={"Chennai"} />
          <Card bgColor={"#FD6663"} title={"17 December"} subtitle={"11:58:12"} />
          <Card bgColor={"#FCA201"} title={"Built using"} subtitle={"React"} />
        </div>

        {/* To Do Form Container */}
        <ToDoFormContainer/>
      </div>
    </div>
  );
}

export default App;