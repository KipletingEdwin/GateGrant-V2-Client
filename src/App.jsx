
import { RouterProvider } from "react-router";
import router from "./router";

function App() {
  
  return (
    <RouterProvider router={router}  />
    // <>
    //   <section>
    //     <h1 className="text-3xl font-bold underline">Hello world!</h1>
    //   </section>
    // </>
  );
}

export default App;
