import BootstrapTopicPage from "../../../components/bootstrapTopicPage/index.jsx";
import { bootstrapSections } from "../../../data/bootstrapSections.js";

const section = bootstrapSections.find((item) => item.slug === "examples-and-upgrading");
const topic = section.items.find((item) => item.slug === "migration-to-v5");

const Page = () => <BootstrapTopicPage section={section} topic={topic} />;

export default Page;
