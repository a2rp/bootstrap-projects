import BootstrapTopicPage from "../../../components/bootstrapTopicPage/index.jsx";
import { bootstrapSections } from "../../../data/bootstrapSections.js";

const section = bootstrapSections.find((item) => item.slug === "layout");
const topic = section.items.find((item) => item.slug === "grid-system");

const Page = () => <BootstrapTopicPage section={section} topic={topic} />;

export default Page;
