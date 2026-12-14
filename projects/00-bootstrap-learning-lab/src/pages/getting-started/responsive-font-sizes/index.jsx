import BootstrapTopicPage from "../../../components/bootstrapTopicPage/index.jsx";
import { bootstrapSections } from "../../../data/bootstrapSections.js";

const section = bootstrapSections.find((item) => item.slug === "getting-started");
const topic = section.items.find((item) => item.slug === "responsive-font-sizes");

const Page = () => <BootstrapTopicPage section={section} topic={topic} />;

export default Page;
