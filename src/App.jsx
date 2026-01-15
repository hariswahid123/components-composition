import Layout from "./components/Layout";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";
import Footer from "./components/Footer";

function App() {
  return (
    <Layout>
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <Main>
          <h1 className="text-xl font-semibold mb-2">
            Main Content
          </h1>
          <p>
            This content is passed to the Main component
            using <code>children</code>.
          </p>
        </Main>
      </div>

      <Footer />
    </Layout>
  );
}

export default App;
