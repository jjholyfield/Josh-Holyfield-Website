import { Switch, Route } from "wouter";
import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Optimize from "@/pages/Optimize";
import NotFound from "@/pages/NotFound";

function ScrollToTop() {
  if (typeof window !== "undefined") {
    window.scrollTo(0, 0);
  }
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/">
        <ScrollToTop />
        <Home />
      </Route>
      <Route path="/about">
        <ScrollToTop />
        <About />
      </Route>
      <Route path="/optimize">
        <ScrollToTop />
        <Optimize />
      </Route>
      <Route>
        <ScrollToTop />
        <NotFound />
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <Layout>
      <Router />
    </Layout>
  );
}
