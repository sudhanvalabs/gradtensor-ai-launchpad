import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Capability from "@/pages/Capability";
import Evaluation from "@/pages/Evaluation";
import AgentKitRun from "@/pages/AgentKitRun";
import Insights from "@/pages/Insights";
import Article from "@/pages/Article";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const App = () => (
  <Layout>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/capability" element={<Capability />} />
      <Route path="/evaluation" element={<Evaluation />} />
      <Route path="/agent-evaluation-kit" element={<AgentKitRun />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/insights/:slug" element={<Article />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Analytics />
  </Layout>
);

export default App;
