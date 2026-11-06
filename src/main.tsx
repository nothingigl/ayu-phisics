import { ThemeProvider } from "./app/Theme";
import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./styles/main.css";
createRoot(document.getElementById("root")!).render(<ThemeProvider><App /></ThemeProvider>);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const register = () => {
    void navigator.serviceWorker.register(new URL('sw.js', document.baseURI), {updateViaCache:'none'})
      .catch(error => console.warn('PhysicsMind offline setup unavailable:', error));
  };
  if(document.readyState === 'complete') register();
  else window.addEventListener('load', register, {once:true});
}
