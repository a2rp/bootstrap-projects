import BootstrapTopicPage from "../../../components/bootstrapTopicPage/index.jsx";
import { bootstrapSections } from "../../../data/bootstrapSections.js";

const section = bootstrapSections.find((item) => item.slug === "content");
const topic = section.items.find((item) => item.slug === "images");

const Page = () => <BootstrapTopicPage section={section} topic={topic} />;

export default Page;
