import ContextExample from "./components/ContextExample"
import Counter from "./components/counter"
import CounterApp from "./components/useCallBack"
import UsersList from "./components/userList"


function App() {
  return (
    <>
      <h1 className="header">React Test Code</h1>
      <section className="code-block">
        <Counter />
      </section>
      <section className="code-block">
        <CounterApp />
      </section>
      <section className="code-block">
        <UsersList />
      </section>
      <section className="code-block">
        <ContextExample />
      </section>
    </>
  )
}

export default App
