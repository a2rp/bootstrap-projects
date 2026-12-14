import BootstrapTopicPage from "../../components/bootstrapTopicPage/index.jsx";
import { bootstrapSections } from "../../data/bootstrapSections.js";

const section = bootstrapSections.find((item) => item.slug === "utilities");

const Page = () => <BootstrapTopicPage section={section} />;

export default Page;
