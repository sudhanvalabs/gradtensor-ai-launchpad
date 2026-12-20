import { Helmet } from "react-helmet-async";
import { PageHeader, TextLink } from "@/components/Blocks";

const NotFound = () => (
  <>
    <Helmet>
      <title>Page not found | GradTensor</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <PageHeader title="Page not found">
      <p>The page you asked for is not on this site.</p>
    </PageHeader>
    <div className="page">
      <TextLink to="/">Go to the home page</TextLink>
    </div>
  </>
);

export default NotFound;
