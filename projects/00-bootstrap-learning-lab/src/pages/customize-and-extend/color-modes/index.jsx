import BootstrapTopicPage from "../../../components/bootstrapTopicPage/index.jsx";
import { bootstrapSections } from "../../../data/bootstrapSections.js";

const section = bootstrapSections.find((item) => item.slug === "customize-and-extend");
const topic = section.items.find((item) => item.slug === "color-modes");

const Page = () => <BootstrapTopicPage section={section} topic={topic} />;

export default Page;
