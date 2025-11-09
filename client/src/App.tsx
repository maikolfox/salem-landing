import { Toaster } from "@/components/ui/toaster";
import Home from "./pages/Home";

// Application simplifiée sans backend ni base de données
function App() {
  return (
    <>
      <Home />
      <Toaster />
    </>
  );
}

export default App;
