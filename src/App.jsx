//External Css
import "./App.css";

//Router
import { AppRouter } from "./routes/AppRouter";


//Toast
import { Toaster } from "react-hot-toast";

//Redux
import { store } from "./redux/store";
import { Provider } from "react-redux";



export const App = () => {
  return (
    <Provider store={store}>
      <AppRouter />
      <Toaster
  position="top-center"
  toastOptions={{ duration: 3000 }}
  containerStyle={{ zIndex: 999999 }}

/>
    </Provider>
  )
}